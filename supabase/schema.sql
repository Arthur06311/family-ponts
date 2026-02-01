-- =====================================================
-- Family Points App - Database Schema
-- =====================================================
-- Execute este script no Supabase SQL Editor
-- Certifique-se de ter a extensão uuid-ossp habilitada

-- Habilitar extensão UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- ENUMS
-- =====================================================

CREATE TYPE member_role AS ENUM ('admin', 'member');
CREATE TYPE task_recurrence AS ENUM ('once', 'daily', 'weekly');
CREATE TYPE completion_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE redemption_status AS ENUM ('pending', 'approved', 'completed');
CREATE TYPE transaction_type AS ENUM ('task', 'reward', 'bonus', 'adjustment');

-- =====================================================
-- TABLES
-- =====================================================

-- Tabela de Famílias
CREATE TABLE families (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  code VARCHAR(6) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Membros
CREATE TABLE members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  avatar_url TEXT,
  role member_role DEFAULT 'member',
  points INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(family_id, user_id)
);

-- Tabela de Tarefas
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  points INTEGER NOT NULL CHECK (points > 0),
  icon_url TEXT,
  recurrence task_recurrence DEFAULT 'once',
  assigned_to UUID REFERENCES members(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES members(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Completude de Tarefas
CREATE TABLE task_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  status completion_status DEFAULT 'pending',
  proof_url TEXT,
  notes TEXT,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  approved_at TIMESTAMPTZ,
  approved_by UUID REFERENCES members(id) ON DELETE SET NULL
);

-- Tabela de Recompensas
CREATE TABLE rewards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  cost INTEGER NOT NULL CHECK (cost > 0),
  image_url TEXT,
  quantity INTEGER, -- NULL = ilimitado
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Resgates
CREATE TABLE redemptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reward_id UUID NOT NULL REFERENCES rewards(id) ON DELETE CASCADE,
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  status redemption_status DEFAULT 'pending',
  redeemed_at TIMESTAMPTZ DEFAULT NOW(),
  approved_at TIMESTAMPTZ,
  approved_by UUID REFERENCES members(id) ON DELETE SET NULL
);

-- Tabela de Transações de Pontos (histórico)
CREATE TABLE point_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  type transaction_type NOT NULL,
  reference_id UUID,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX idx_members_family ON members(family_id);
CREATE INDEX idx_members_user ON members(user_id);
CREATE INDEX idx_tasks_family ON tasks(family_id);
CREATE INDEX idx_tasks_assigned ON tasks(assigned_to);
CREATE INDEX idx_completions_task ON task_completions(task_id);
CREATE INDEX idx_completions_member ON task_completions(member_id);
CREATE INDEX idx_completions_status ON task_completions(status);
CREATE INDEX idx_rewards_family ON rewards(family_id);
CREATE INDEX idx_redemptions_reward ON redemptions(reward_id);
CREATE INDEX idx_redemptions_member ON redemptions(member_id);
CREATE INDEX idx_transactions_member ON point_transactions(member_id);
CREATE INDEX idx_transactions_type ON point_transactions(type);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para families
CREATE TRIGGER families_updated_at
  BEFORE UPDATE ON families
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Função para adicionar pontos ao membro
CREATE OR REPLACE FUNCTION add_points_to_member(
  p_member_id UUID,
  p_amount INTEGER,
  p_type transaction_type,
  p_reference_id UUID DEFAULT NULL,
  p_description TEXT DEFAULT NULL
)
RETURNS void AS $$
BEGIN
  -- Atualizar pontos do membro
  UPDATE members 
  SET points = points + p_amount 
  WHERE id = p_member_id;
  
  -- Registrar transação
  INSERT INTO point_transactions (member_id, amount, type, reference_id, description)
  VALUES (p_member_id, p_amount, p_type, p_reference_id, p_description);
END;
$$ LANGUAGE plpgsql;

-- Função para aprovar tarefa e dar pontos
CREATE OR REPLACE FUNCTION approve_task_completion(
  p_completion_id UUID,
  p_approver_id UUID
)
RETURNS void AS $$
DECLARE
  v_member_id UUID;
  v_task_id UUID;
  v_points INTEGER;
  v_task_title VARCHAR(200);
BEGIN
  -- Pegar informações da conclusão
  SELECT tc.member_id, tc.task_id, t.points, t.title
  INTO v_member_id, v_task_id, v_points, v_task_title
  FROM task_completions tc
  JOIN tasks t ON t.id = tc.task_id
  WHERE tc.id = p_completion_id;
  
  -- Atualizar status
  UPDATE task_completions 
  SET status = 'approved', approved_at = NOW(), approved_by = p_approver_id
  WHERE id = p_completion_id;
  
  -- Dar pontos
  PERFORM add_points_to_member(
    v_member_id, 
    v_points, 
    'task', 
    v_task_id, 
    'Tarefa concluída: ' || v_task_title
  );
END;
$$ LANGUAGE plpgsql;

-- Função para resgatar recompensa
CREATE OR REPLACE FUNCTION redeem_reward(
  p_member_id UUID,
  p_reward_id UUID
)
RETURNS UUID AS $$
DECLARE
  v_cost INTEGER;
  v_current_points INTEGER;
  v_quantity INTEGER;
  v_redemption_id UUID;
  v_reward_title VARCHAR(200);
BEGIN
  -- Pegar custo e quantidade da recompensa
  SELECT cost, quantity, title INTO v_cost, v_quantity, v_reward_title
  FROM rewards 
  WHERE id = p_reward_id AND is_active = true;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Recompensa não encontrada ou inativa';
  END IF;
  
  -- Verificar quantidade disponível
  IF v_quantity IS NOT NULL AND v_quantity <= 0 THEN
    RAISE EXCEPTION 'Recompensa esgotada';
  END IF;
  
  -- Pegar pontos do membro
  SELECT points INTO v_current_points FROM members WHERE id = p_member_id;
  
  IF v_current_points < v_cost THEN
    RAISE EXCEPTION 'Pontos insuficientes';
  END IF;
  
  -- Criar resgate
  INSERT INTO redemptions (reward_id, member_id)
  VALUES (p_reward_id, p_member_id)
  RETURNING id INTO v_redemption_id;
  
  -- Descontar pontos
  PERFORM add_points_to_member(
    p_member_id, 
    -v_cost, 
    'reward', 
    p_reward_id, 
    'Resgate: ' || v_reward_title
  );
  
  -- Decrementar quantidade se limitada
  IF v_quantity IS NOT NULL THEN
    UPDATE rewards SET quantity = quantity - 1 WHERE id = p_reward_id;
  END IF;
  
  RETURN v_redemption_id;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

ALTER TABLE families ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE redemptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE point_transactions ENABLE ROW LEVEL SECURITY;

-- Política: Usuários podem ver famílias onde são membros
CREATE POLICY "Users can view their families"
ON families FOR SELECT
USING (
  id IN (SELECT family_id FROM members WHERE user_id = auth.uid())
);

-- Política: Qualquer usuário autenticado pode criar família
CREATE POLICY "Authenticated users can create families"
ON families FOR INSERT
WITH CHECK (auth.uid() IS NOT NULL);

-- Política: Admins podem atualizar sua família
CREATE POLICY "Admins can update their family"
ON families FOR UPDATE
USING (
  id IN (
    SELECT family_id FROM members 
    WHERE user_id = auth.uid() AND role = 'admin'
  )
);

-- Política: Usuários podem ver membros da sua família
CREATE POLICY "Users can view family members"
ON members FOR SELECT
USING (
  family_id IN (SELECT family_id FROM members WHERE user_id = auth.uid())
);

-- Política: Usuários autenticados podem se tornar membros
CREATE POLICY "Authenticated users can become members"
ON members FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Política: Usuários podem atualizar seu próprio perfil
CREATE POLICY "Users can update own profile"
ON members FOR UPDATE
USING (user_id = auth.uid());

-- Política: Admins podem atualizar membros da família
CREATE POLICY "Admins can update family members"
ON members FOR UPDATE
USING (
  family_id IN (
    SELECT family_id FROM members 
    WHERE user_id = auth.uid() AND role = 'admin'
  )
);

-- Política: Usuários podem ver tarefas da sua família
CREATE POLICY "Users can view family tasks"
ON tasks FOR SELECT
USING (
  family_id IN (SELECT family_id FROM members WHERE user_id = auth.uid())
);

-- Política: Admins podem criar tarefas
CREATE POLICY "Admins can create tasks"
ON tasks FOR INSERT
WITH CHECK (
  family_id IN (
    SELECT family_id FROM members 
    WHERE user_id = auth.uid() AND role = 'admin'
  )
);

-- Política: Admins podem atualizar tarefas
CREATE POLICY "Admins can update tasks"
ON tasks FOR UPDATE
USING (
  family_id IN (
    SELECT family_id FROM members 
    WHERE user_id = auth.uid() AND role = 'admin'
  )
);

-- Política: Admins podem deletar tarefas
CREATE POLICY "Admins can delete tasks"
ON tasks FOR DELETE
USING (
  family_id IN (
    SELECT family_id FROM members 
    WHERE user_id = auth.uid() AND role = 'admin'
  )
);

-- Política: Usuários podem ver conclusões da família
CREATE POLICY "Users can view family completions"
ON task_completions FOR SELECT
USING (
  task_id IN (
    SELECT id FROM tasks WHERE family_id IN (
      SELECT family_id FROM members WHERE user_id = auth.uid()
    )
  )
);

-- Política: Membros podem completar tarefas
CREATE POLICY "Members can complete tasks"
ON task_completions FOR INSERT
WITH CHECK (
  member_id IN (SELECT id FROM members WHERE user_id = auth.uid())
);

-- Política: Admins podem atualizar conclusões (aprovar/rejeitar)
CREATE POLICY "Admins can update completions"
ON task_completions FOR UPDATE
USING (
  task_id IN (
    SELECT id FROM tasks WHERE family_id IN (
      SELECT family_id FROM members 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  )
);

-- Política: Usuários podem ver recompensas da família
CREATE POLICY "Users can view family rewards"
ON rewards FOR SELECT
USING (
  family_id IN (SELECT family_id FROM members WHERE user_id = auth.uid())
);

-- Política: Admins podem gerenciar recompensas
CREATE POLICY "Admins can manage rewards"
ON rewards FOR ALL
USING (
  family_id IN (
    SELECT family_id FROM members 
    WHERE user_id = auth.uid() AND role = 'admin'
  )
);

-- Política: Usuários podem ver resgates da família
CREATE POLICY "Users can view family redemptions"
ON redemptions FOR SELECT
USING (
  reward_id IN (
    SELECT id FROM rewards WHERE family_id IN (
      SELECT family_id FROM members WHERE user_id = auth.uid()
    )
  )
);

-- Política: Membros podem resgatar recompensas
CREATE POLICY "Members can redeem rewards"
ON redemptions FOR INSERT
WITH CHECK (
  member_id IN (SELECT id FROM members WHERE user_id = auth.uid())
);

-- Política: Admins podem atualizar resgates
CREATE POLICY "Admins can update redemptions"
ON redemptions FOR UPDATE
USING (
  reward_id IN (
    SELECT id FROM rewards WHERE family_id IN (
      SELECT family_id FROM members 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  )
);

-- Política: Usuários podem ver suas transações
CREATE POLICY "Users can view own transactions"
ON point_transactions FOR SELECT
USING (
  member_id IN (SELECT id FROM members WHERE user_id = auth.uid())
);

-- Política: Sistema pode criar transações (via functions)
CREATE POLICY "System can create transactions"
ON point_transactions FOR INSERT
WITH CHECK (
  member_id IN (SELECT id FROM members WHERE user_id = auth.uid())
  OR auth.uid() IS NOT NULL
);

-- =====================================================
-- SEED DATA (opcional - para testes)
-- =====================================================

-- Descomente para inserir dados de exemplo:
/*
-- Inserir família de exemplo
INSERT INTO families (id, name, code) VALUES 
  ('11111111-1111-1111-1111-111111111111', 'Família Silva', 'ABC123');

-- Nota: Membros precisam ser criados após o usuário se autenticar
-- pois referenciam auth.users
*/
