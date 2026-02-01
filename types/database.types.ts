export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      families: {
        Row: {
          id: string
          name: string
          code: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          code: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          code?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      members: {
        Row: {
          id: string
          family_id: string
          user_id: string
          name: string
          avatar_url: string | null
          role: 'admin' | 'member'
          points: number
          created_at: string
        }
        Insert: {
          id?: string
          family_id: string
          user_id: string
          name: string
          avatar_url?: string | null
          role?: 'admin' | 'member'
          points?: number
          created_at?: string
        }
        Update: {
          id?: string
          family_id?: string
          user_id?: string
          name?: string
          avatar_url?: string | null
          role?: 'admin' | 'member'
          points?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'members_family_id_fkey'
            columns: ['family_id']
            referencedRelation: 'families'
            referencedColumns: ['id']
          }
        ]
      }
      tasks: {
        Row: {
          id: string
          family_id: string
          title: string
          description: string | null
          points: number
          icon_url: string | null
          recurrence: 'once' | 'daily' | 'weekly'
          assigned_to: string | null
          is_active: boolean
          created_by: string | null
          created_at: string
        }
        Insert: {
          id?: string
          family_id: string
          title: string
          description?: string | null
          points: number
          icon_url?: string | null
          recurrence?: 'once' | 'daily' | 'weekly'
          assigned_to?: string | null
          is_active?: boolean
          created_by?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          family_id?: string
          title?: string
          description?: string | null
          points?: number
          icon_url?: string | null
          recurrence?: 'once' | 'daily' | 'weekly'
          assigned_to?: string | null
          is_active?: boolean
          created_by?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'tasks_family_id_fkey'
            columns: ['family_id']
            referencedRelation: 'families'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'tasks_assigned_to_fkey'
            columns: ['assigned_to']
            referencedRelation: 'members'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'tasks_created_by_fkey'
            columns: ['created_by']
            referencedRelation: 'members'
            referencedColumns: ['id']
          }
        ]
      }
      task_completions: {
        Row: {
          id: string
          task_id: string
          member_id: string
          status: 'pending' | 'approved' | 'rejected'
          proof_url: string | null
          notes: string | null
          completed_at: string
          approved_at: string | null
          approved_by: string | null
        }
        Insert: {
          id?: string
          task_id: string
          member_id: string
          status?: 'pending' | 'approved' | 'rejected'
          proof_url?: string | null
          notes?: string | null
          completed_at?: string
          approved_at?: string | null
          approved_by?: string | null
        }
        Update: {
          id?: string
          task_id?: string
          member_id?: string
          status?: 'pending' | 'approved' | 'rejected'
          proof_url?: string | null
          notes?: string | null
          completed_at?: string
          approved_at?: string | null
          approved_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'task_completions_task_id_fkey'
            columns: ['task_id']
            referencedRelation: 'tasks'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'task_completions_member_id_fkey'
            columns: ['member_id']
            referencedRelation: 'members'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'task_completions_approved_by_fkey'
            columns: ['approved_by']
            referencedRelation: 'members'
            referencedColumns: ['id']
          }
        ]
      }
      rewards: {
        Row: {
          id: string
          family_id: string
          title: string
          description: string | null
          cost: number
          image_url: string | null
          quantity: number | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          family_id: string
          title: string
          description?: string | null
          cost: number
          image_url?: string | null
          quantity?: number | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          family_id?: string
          title?: string
          description?: string | null
          cost?: number
          image_url?: string | null
          quantity?: number | null
          is_active?: boolean
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'rewards_family_id_fkey'
            columns: ['family_id']
            referencedRelation: 'families'
            referencedColumns: ['id']
          }
        ]
      }
      redemptions: {
        Row: {
          id: string
          reward_id: string
          member_id: string
          status: 'pending' | 'approved' | 'completed'
          redeemed_at: string
          approved_at: string | null
          approved_by: string | null
        }
        Insert: {
          id?: string
          reward_id: string
          member_id: string
          status?: 'pending' | 'approved' | 'completed'
          redeemed_at?: string
          approved_at?: string | null
          approved_by?: string | null
        }
        Update: {
          id?: string
          reward_id?: string
          member_id?: string
          status?: 'pending' | 'approved' | 'completed'
          redeemed_at?: string
          approved_at?: string | null
          approved_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'redemptions_reward_id_fkey'
            columns: ['reward_id']
            referencedRelation: 'rewards'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'redemptions_member_id_fkey'
            columns: ['member_id']
            referencedRelation: 'members'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'redemptions_approved_by_fkey'
            columns: ['approved_by']
            referencedRelation: 'members'
            referencedColumns: ['id']
          }
        ]
      }
      point_transactions: {
        Row: {
          id: string
          member_id: string
          amount: number
          type: 'task' | 'reward' | 'bonus' | 'adjustment'
          reference_id: string | null
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          member_id: string
          amount: number
          type: 'task' | 'reward' | 'bonus' | 'adjustment'
          reference_id?: string | null
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          member_id?: string
          amount?: number
          type?: 'task' | 'reward' | 'bonus' | 'adjustment'
          reference_id?: string | null
          description?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'point_transactions_member_id_fkey'
            columns: ['member_id']
            referencedRelation: 'members'
            referencedColumns: ['id']
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      member_role: 'admin' | 'member'
      task_recurrence: 'once' | 'daily' | 'weekly'
      completion_status: 'pending' | 'approved' | 'rejected'
      redemption_status: 'pending' | 'approved' | 'completed'
      transaction_type: 'task' | 'reward' | 'bonus' | 'adjustment'
    }
  }
}

// Helper types for easier usage
export type Family = Database['public']['Tables']['families']['Row']
export type FamilyInsert = Database['public']['Tables']['families']['Insert']

export type Member = Database['public']['Tables']['members']['Row']
export type MemberInsert = Database['public']['Tables']['members']['Insert']

export type Task = Database['public']['Tables']['tasks']['Row']
export type TaskInsert = Database['public']['Tables']['tasks']['Insert']

export type TaskCompletion = Database['public']['Tables']['task_completions']['Row']
export type TaskCompletionInsert = Database['public']['Tables']['task_completions']['Insert']

export type Reward = Database['public']['Tables']['rewards']['Row']
export type RewardInsert = Database['public']['Tables']['rewards']['Insert']

export type Redemption = Database['public']['Tables']['redemptions']['Row']
export type RedemptionInsert = Database['public']['Tables']['redemptions']['Insert']

export type PointTransaction = Database['public']['Tables']['point_transactions']['Row']
export type PointTransactionInsert = Database['public']['Tables']['point_transactions']['Insert']

// Extended types with relations
export type TaskWithMember = Task & {
  assigned_member?: Member | null
  created_by_member?: Member | null
}

export type TaskCompletionWithDetails = TaskCompletion & {
  task: Task
  member: Member
  approved_by_member?: Member | null
}

export type RedemptionWithDetails = Redemption & {
  reward: Reward
  member: Member
  approved_by_member?: Member | null
}
