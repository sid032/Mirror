export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name?: string | null;
          avatar_url?: string | null;
        };
        Update: {
          display_name?: string | null;
          avatar_url?: string | null;
        };
      };
      quiz_sessions: {
        Row: {
          id: string;
          user_id: string;
          answers: Record<string, unknown>[];
          personality_code: string;
          spectrum_scores: {
            risk: number;
            origin: number;
            decision: number;
            values: number;
          };
          completed_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          answers: Record<string, unknown>[];
          personality_code: string;
          spectrum_scores: {
            risk: number;
            origin: number;
            decision: number;
            values: number;
          };
        };
        Update: never;
      };
      personalized_inputs: {
        Row: {
          id: string;
          user_id: string;
          quiz_session_id: string;
          age: number;
          dependents: number;
          income_band: string;
          state: string;
          homeowner: boolean;
          has_mortgage: boolean;
          primary_goal: string;
          existing_assets: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          quiz_session_id: string;
          age: number;
          dependents: number;
          income_band: string;
          state: string;
          homeowner: boolean;
          has_mortgage: boolean;
          primary_goal: string;
          existing_assets: string;
        };
        Update: {
          age?: number;
          dependents?: number;
          income_band?: string;
          state?: string;
          homeowner?: boolean;
          has_mortgage?: boolean;
          primary_goal?: string;
          existing_assets?: string;
        };
      };
      recommendations: {
        Row: {
          id: string;
          user_id: string;
          quiz_session_id: string;
          personality_code: string;
          allocation: Record<string, number>;
          holdings: Record<string, unknown>[];
          phasing_guidance: string;
          rationale: string;
          narrative_depth: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          quiz_session_id: string;
          personality_code: string;
          allocation: Record<string, number>;
          holdings: Record<string, unknown>[];
          phasing_guidance: string;
          rationale: string;
          narrative_depth?: string;
        };
        Update: never;
      };
      backtest_runs: {
        Row: {
          id: string;
          user_id: string;
          recommendation_id: string;
          start_date: string;
          initial_amount: number;
          monthly_contribution: number;
          results: Record<string, unknown>;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          recommendation_id: string;
          start_date: string;
          initial_amount: number;
          monthly_contribution: number;
          results: Record<string, unknown>;
        };
        Update: never;
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          plan: string;
          status: string;
          current_period_end: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          plan?: string;
          status?: string;
          current_period_end?: string | null;
        };
        Update: {
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          plan?: string;
          status?: string;
          current_period_end?: string | null;
        };
      };
    };
  };
}
