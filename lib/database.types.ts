export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      agent_library_documents: {
        Row: { slug: string; family: string; title: string; source: string; revision: string; content: string; updated_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
      agent_library_suggestions: {
        Row: { id: string; slug: string; base_revision: string; body: string; user_id: string; created_at: string }
        Insert: { slug: string; base_revision: string; body: string; user_id?: string }
        Update: { body?: string }
        Relationships: []
      }
      todos: {
        Row: {
          id: string
          user_id: string
          title: string
          completed: boolean
          priority: 'low' | 'medium' | 'high'
          due_date: string | null
          memo: string | null
          tags: string[]
          clip: 'work' | 'personal'
          completed_at: string | null
          subtasks: Json
          kanban_status: 'backlog' | 'inprogress' | 'done' | 'hold'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          completed?: boolean
          priority?: 'low' | 'medium' | 'high'
          due_date?: string | null
          memo?: string | null
          tags?: string[]
          clip?: 'work' | 'personal'
          completed_at?: string | null
          subtasks?: Json
          kanban_status?: 'backlog' | 'inprogress' | 'done' | 'hold'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          completed?: boolean
          priority?: 'low' | 'medium' | 'high'
          due_date?: string | null
          memo?: string | null
          tags?: string[]
          clip?: 'work' | 'personal'
          completed_at?: string | null
          subtasks?: Json
          kanban_status?: 'backlog' | 'inprogress' | 'done' | 'hold'
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      habits: {
        Row: {
          id: string
          user_id: string
          name: string
          color: string
          icon: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          color?: string
          icon?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          color?: string
          icon?: string
          created_at?: string
        }
        Relationships: []
      }
      habit_logs: {
        Row: {
          id: string
          habit_id: string
          user_id: string
          date: string
          done: boolean
        }
        Insert: {
          id?: string
          habit_id: string
          user_id: string
          date: string
          done?: boolean
        }
        Update: {
          id?: string
          habit_id?: string
          user_id?: string
          date?: string
          done?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "habit_logs_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          }
        ]
      }
      notes: {
        Row: {
          id: string
          user_id: string
          title: string
          content: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          content?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          content?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          id: string
          user_id: string
          title: string
          start_at: string
          end_at: string | null
          color: string | null
          all_day: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          start_at: string
          end_at?: string | null
          color?: string | null
          all_day?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          start_at?: string
          end_at?: string | null
          color?: string | null
          all_day?: boolean
          created_at?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          id: string
          user_id: string
          name: string
          status: 'active' | 'paused' | 'done'
          repo_url: string | null
          notes: string | null
          tech_stack: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          status?: 'active' | 'paused' | 'done'
          repo_url?: string | null
          notes?: string | null
          tech_stack?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          status?: 'active' | 'paused' | 'done'
          repo_url?: string | null
          notes?: string | null
          tech_stack?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      ideas: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string | null
          cli_tool: 'claude' | 'codex' | 'gemini' | 'auto'
          status: 'inbox' | 'ready' | 'in_progress' | 'done'
          priority: 'low' | 'medium' | 'high'
          generated_script: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string | null
          cli_tool?: 'claude' | 'codex' | 'gemini' | 'auto'
          status?: 'inbox' | 'ready' | 'in_progress' | 'done'
          priority?: 'low' | 'medium' | 'high'
          generated_script?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          description?: string | null
          cli_tool?: 'claude' | 'codex' | 'gemini' | 'auto'
          status?: 'inbox' | 'ready' | 'in_progress' | 'done'
          priority?: 'low' | 'medium' | 'high'
          generated_script?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      links: {
        Row: {
          id: string
          user_id: string
          title: string
          url: string
          emoji: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          url: string
          emoji?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          url?: string
          emoji?: string
          created_at?: string
        }
        Relationships: []
      }
      tracker_sessions: {
        Row: {
          id: string
          user_id: string
          name: string
          month: string
          start_date: string | null
          end_date: string | null
          items: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          user_id: string
          name: string
          month: string
          start_date?: string | null
          end_date?: string | null
          items?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          month?: string
          start_date?: string | null
          end_date?: string | null
          items?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      routines: {
        Row: {
          id: string
          user_id: string
          title: string
          type: 'daily' | 'weekly' | 'monthly'
          checked_weeks: string[]
          checked_months: string[]
          checked_days: string[]
          hidden: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          type: 'daily' | 'weekly' | 'monthly'
          checked_weeks?: string[]
          checked_months?: string[]
          checked_days?: string[]
          hidden?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          type?: 'daily' | 'weekly' | 'monthly'
          checked_weeks?: string[]
          checked_months?: string[]
          checked_days?: string[]
          hidden?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_read_agent_library: { Args: Record<string, never>; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']
