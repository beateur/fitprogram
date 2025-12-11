export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          goal: string | null;
          level: string | null;
          equipment: Json | null;
          physical_constraints: Json | null;
          preferences_json: Json | null;
          current_subscription_id: string | null;
          onboarding_completed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          goal?: string | null;
          level?: string | null;
          equipment?: Json | null;
          physical_constraints?: Json | null;
          preferences_json?: Json | null;
          current_subscription_id?: string | null;
          onboarding_completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          goal?: string | null;
          level?: string | null;
          equipment?: Json | null;
          physical_constraints?: Json | null;
          preferences_json?: Json | null;
          current_subscription_id?: string | null;
          onboarding_completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      programs: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          goal: string;
          level: string;
          duration_weeks: number;
          sessions_per_week: number;
          equipment_required: Json | null;
          ai_params: Json | null;
          status: "active" | "completed" | "paused";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description?: string | null;
          goal: string;
          level: string;
          duration_weeks: number;
          sessions_per_week: number;
          equipment_required?: Json | null;
          ai_params?: Json | null;
          status?: "active" | "completed" | "paused";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          description?: string | null;
          goal?: string;
          level?: string;
          duration_weeks?: number;
          sessions_per_week?: number;
          equipment_required?: Json | null;
          ai_params?: Json | null;
          status?: "active" | "completed" | "paused";
          created_at?: string;
          updated_at?: string;
        };
      };
      sessions: {
        Row: {
          id: string;
          program_id: string;
          week_number: number;
          day_number: number;
          name: string;
          description: string | null;
          estimated_duration_minutes: number;
          muscle_groups: string[] | null;
          status: "pending" | "completed" | "skipped";
          completed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          program_id: string;
          week_number: number;
          day_number: number;
          name: string;
          description?: string | null;
          estimated_duration_minutes: number;
          muscle_groups?: string[] | null;
          status?: "pending" | "completed" | "skipped";
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          program_id?: string;
          week_number?: number;
          day_number?: number;
          name?: string;
          description?: string | null;
          estimated_duration_minutes?: number;
          muscle_groups?: string[] | null;
          status?: "pending" | "completed" | "skipped";
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      exercises: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          instructions: string | null;
          muscle_groups: string[];
          equipment: string[] | null;
          difficulty: "beginner" | "intermediate" | "advanced";
          video_url: string | null;
          thumbnail_url: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          instructions?: string | null;
          muscle_groups: string[];
          equipment?: string[] | null;
          difficulty: "beginner" | "intermediate" | "advanced";
          video_url?: string | null;
          thumbnail_url?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          instructions?: string | null;
          muscle_groups?: string[];
          equipment?: string[] | null;
          difficulty?: "beginner" | "intermediate" | "advanced";
          video_url?: string | null;
          thumbnail_url?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      session_exercises: {
        Row: {
          id: string;
          session_id: string;
          exercise_id: string;
          order_index: number;
          sets: number;
          reps: string;
          weight_kg: number | null;
          rest_seconds: number;
          notes: string | null;
          ai_adjusted: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          exercise_id: string;
          order_index: number;
          sets: number;
          reps: string;
          weight_kg?: number | null;
          rest_seconds: number;
          notes?: string | null;
          ai_adjusted?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          exercise_id?: string;
          order_index?: number;
          sets?: number;
          reps?: string;
          weight_kg?: number | null;
          rest_seconds?: number;
          notes?: string | null;
          ai_adjusted?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      performance_logs: {
        Row: {
          id: string;
          user_id: string;
          session_id: string;
          session_exercise_id: string;
          actual_sets: number;
          actual_reps: string;
          actual_weight_kg: number | null;
          feedback: "too_easy" | "ok" | "too_hard" | "pain";
          pain_location: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          session_id: string;
          session_exercise_id: string;
          actual_sets: number;
          actual_reps: string;
          actual_weight_kg?: number | null;
          feedback: "too_easy" | "ok" | "too_hard" | "pain";
          pain_location?: string | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          session_id?: string;
          session_exercise_id?: string;
          actual_sets?: number;
          actual_reps?: string;
          actual_weight_kg?: number | null;
          feedback?: "too_easy" | "ok" | "too_hard" | "pain";
          pain_location?: string | null;
          notes?: string | null;
          created_at?: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          stripe_customer_id: string;
          stripe_subscription_id: string;
          plan: "free" | "premium" | "ultra";
          status: "active" | "canceled" | "past_due" | "incomplete";
          current_period_start: string;
          current_period_end: string;
          cancel_at_period_end: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          stripe_customer_id: string;
          stripe_subscription_id: string;
          plan: "free" | "premium" | "ultra";
          status?: "active" | "canceled" | "past_due" | "incomplete";
          current_period_start: string;
          current_period_end: string;
          cancel_at_period_end?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          stripe_customer_id?: string;
          stripe_subscription_id?: string;
          plan?: "free" | "premium" | "ultra";
          status?: "active" | "canceled" | "past_due" | "incomplete";
          current_period_start?: string;
          current_period_end?: string;
          cancel_at_period_end?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      payments: {
        Row: {
          id: string;
          user_id: string;
          subscription_id: string | null;
          stripe_payment_intent_id: string;
          amount_cents: number;
          currency: string;
          status: "succeeded" | "pending" | "failed";
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          subscription_id?: string | null;
          stripe_payment_intent_id: string;
          amount_cents: number;
          currency?: string;
          status: "succeeded" | "pending" | "failed";
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          subscription_id?: string | null;
          stripe_payment_intent_id?: string;
          amount_cents?: number;
          currency?: string;
          status?: "succeeded" | "pending" | "failed";
          created_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          title: string;
          message: string;
          read: boolean;
          data: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: string;
          title: string;
          message: string;
          read?: boolean;
          data?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          type?: string;
          title?: string;
          message?: string;
          read?: boolean;
          data?: Json | null;
          created_at?: string;
        };
      };
      admin_users: {
        Row: {
          id: string;
          user_id: string;
          role: "admin" | "content_manager";
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          role: "admin" | "content_manager";
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          role?: "admin" | "content_manager";
          created_at?: string;
        };
      };
      ai_generation_requests: {
        Row: {
          id: string;
          user_id: string;
          program_id: string | null;
          request_type: "program" | "adaptation" | "variation";
          input_params: Json;
          output_data: Json | null;
          tokens_used: number | null;
          status: "pending" | "completed" | "failed";
          error_message: string | null;
          created_at: string;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          program_id?: string | null;
          request_type: "program" | "adaptation" | "variation";
          input_params: Json;
          output_data?: Json | null;
          tokens_used?: number | null;
          status?: "pending" | "completed" | "failed";
          error_message?: string | null;
          created_at?: string;
          completed_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          program_id?: string | null;
          request_type?: "program" | "adaptation" | "variation";
          input_params?: Json;
          output_data?: Json | null;
          tokens_used?: number | null;
          status?: "pending" | "completed" | "failed";
          error_message?: string | null;
          created_at?: string;
          completed_at?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      user_goal: "weight_loss" | "muscle_gain" | "fitness" | "strength" | "flexibility";
      user_level: "beginner" | "intermediate" | "advanced";
      program_status: "active" | "completed" | "paused";
      session_status: "pending" | "completed" | "skipped";
      exercise_difficulty: "beginner" | "intermediate" | "advanced";
      feedback_type: "too_easy" | "ok" | "too_hard" | "pain";
      subscription_plan: "free" | "premium" | "ultra";
      subscription_status: "active" | "canceled" | "past_due" | "incomplete";
      payment_status: "succeeded" | "pending" | "failed";
      admin_role: "admin" | "content_manager";
      ai_request_type: "program" | "adaptation" | "variation";
      ai_request_status: "pending" | "completed" | "failed";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];

export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];

export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];

export type Enums<T extends keyof Database["public"]["Enums"]> =
  Database["public"]["Enums"][T];
