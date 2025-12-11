-- ===========================================
-- FitProgram - Migration initiale
-- ===========================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enums
CREATE TYPE user_goal AS ENUM ('weight_loss', 'muscle_gain', 'fitness', 'strength', 'flexibility');
CREATE TYPE user_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE program_status AS ENUM ('active', 'completed', 'paused');
CREATE TYPE session_status AS ENUM ('pending', 'completed', 'skipped');
CREATE TYPE exercise_difficulty AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE feedback_type AS ENUM ('too_easy', 'ok', 'too_hard', 'pain');
CREATE TYPE subscription_plan AS ENUM ('free', 'premium', 'ultra');
CREATE TYPE subscription_status AS ENUM ('active', 'canceled', 'past_due', 'incomplete');
CREATE TYPE payment_status AS ENUM ('succeeded', 'pending', 'failed');
CREATE TYPE admin_role AS ENUM ('admin', 'content_manager');
CREATE TYPE ai_request_type AS ENUM ('program', 'adaptation', 'variation');
CREATE TYPE ai_request_status AS ENUM ('pending', 'completed', 'failed');

-- ===========================================
-- Table: users
-- ===========================================
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  goal user_goal,
  level user_level,
  equipment JSONB DEFAULT '[]'::jsonb,
  physical_constraints JSONB DEFAULT '[]'::jsonb,
  preferences_json JSONB DEFAULT '{}'::jsonb,
  current_subscription_id UUID,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Table: exercises
-- ===========================================
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  instructions TEXT,
  muscle_groups TEXT[] NOT NULL,
  equipment TEXT[] DEFAULT '{}',
  difficulty exercise_difficulty NOT NULL,
  video_url TEXT,
  thumbnail_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Table: programs
-- ===========================================
CREATE TABLE programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  goal user_goal NOT NULL,
  level user_level NOT NULL,
  duration_weeks INTEGER NOT NULL CHECK (duration_weeks >= 1 AND duration_weeks <= 52),
  sessions_per_week INTEGER NOT NULL CHECK (sessions_per_week >= 1 AND sessions_per_week <= 7),
  equipment_required JSONB DEFAULT '[]'::jsonb,
  ai_params JSONB DEFAULT '{}'::jsonb,
  status program_status DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Table: sessions
-- ===========================================
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  week_number INTEGER NOT NULL CHECK (week_number >= 1),
  day_number INTEGER NOT NULL CHECK (day_number >= 1 AND day_number <= 7),
  name TEXT NOT NULL,
  description TEXT,
  estimated_duration_minutes INTEGER NOT NULL CHECK (estimated_duration_minutes > 0),
  muscle_groups TEXT[],
  status session_status DEFAULT 'pending',
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Table: session_exercises
-- ===========================================
CREATE TABLE session_exercises (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  exercise_id UUID NOT NULL REFERENCES exercises(id) ON DELETE RESTRICT,
  order_index INTEGER NOT NULL,
  sets INTEGER NOT NULL CHECK (sets >= 1),
  reps TEXT NOT NULL, -- Ex: "12", "8-12", "AMRAP"
  weight_kg NUMERIC(6,2),
  rest_seconds INTEGER NOT NULL CHECK (rest_seconds >= 0),
  notes TEXT,
  ai_adjusted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Table: performance_logs
-- ===========================================
CREATE TABLE performance_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  session_exercise_id UUID NOT NULL REFERENCES session_exercises(id) ON DELETE CASCADE,
  actual_sets INTEGER NOT NULL,
  actual_reps TEXT NOT NULL,
  actual_weight_kg NUMERIC(6,2),
  feedback feedback_type NOT NULL,
  pain_location TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Table: subscriptions
-- ===========================================
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stripe_customer_id TEXT NOT NULL,
  stripe_subscription_id TEXT UNIQUE NOT NULL,
  plan subscription_plan NOT NULL DEFAULT 'free',
  status subscription_status NOT NULL DEFAULT 'active',
  current_period_start TIMESTAMPTZ NOT NULL,
  current_period_end TIMESTAMPTZ NOT NULL,
  cancel_at_period_end BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add FK constraint after subscriptions table is created
ALTER TABLE users 
  ADD CONSTRAINT fk_users_subscription 
  FOREIGN KEY (current_subscription_id) 
  REFERENCES subscriptions(id) ON DELETE SET NULL;

-- ===========================================
-- Table: payments
-- ===========================================
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES subscriptions(id) ON DELETE SET NULL,
  stripe_payment_intent_id TEXT UNIQUE NOT NULL,
  amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
  currency TEXT NOT NULL DEFAULT 'eur',
  status payment_status NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Table: notifications
-- ===========================================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Table: admin_users
-- ===========================================
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  role admin_role NOT NULL DEFAULT 'content_manager',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ===========================================
-- Table: ai_generation_requests
-- ===========================================
CREATE TABLE ai_generation_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  program_id UUID REFERENCES programs(id) ON DELETE SET NULL,
  request_type ai_request_type NOT NULL,
  input_params JSONB NOT NULL,
  output_data JSONB,
  tokens_used INTEGER,
  status ai_request_status NOT NULL DEFAULT 'pending',
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- ===========================================
-- Indexes
-- ===========================================
CREATE INDEX idx_programs_user_id ON programs(user_id);
CREATE INDEX idx_programs_status ON programs(status);
CREATE INDEX idx_sessions_program_id ON sessions(program_id);
CREATE INDEX idx_sessions_status ON sessions(status);
CREATE INDEX idx_session_exercises_session_id ON session_exercises(session_id);
CREATE INDEX idx_performance_logs_user_id ON performance_logs(user_id);
CREATE INDEX idx_performance_logs_session_id ON performance_logs(session_id);
CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_stripe_customer_id ON subscriptions(stripe_customer_id);
CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_ai_generation_requests_user_id ON ai_generation_requests(user_id);

-- ===========================================
-- Triggers for updated_at
-- ===========================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_exercises_updated_at
  BEFORE UPDATE ON exercises
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_programs_updated_at
  BEFORE UPDATE ON programs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sessions_updated_at
  BEFORE UPDATE ON sessions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_session_exercises_updated_at
  BEFORE UPDATE ON session_exercises
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at
  BEFORE UPDATE ON subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ===========================================
-- Trigger: Create user profile on signup
-- ===========================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', '')
  );
  RETURN NEW;
END;
$$ language 'plpgsql' SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- ===========================================
-- RLS Policies
-- ===========================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_generation_requests ENABLE ROW LEVEL SECURITY;

-- Users: Can read/update their own profile
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Exercises: Public read, admin write
CREATE POLICY "Exercises are viewable by everyone" ON exercises
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage exercises" ON exercises
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

-- Programs: User isolation
CREATE POLICY "Users can view own programs" ON programs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create programs" ON programs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own programs" ON programs
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own programs" ON programs
  FOR DELETE USING (auth.uid() = user_id);

-- Sessions: Access via program ownership
CREATE POLICY "Users can view own sessions" ON sessions
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM programs WHERE id = sessions.program_id AND user_id = auth.uid())
  );

CREATE POLICY "Users can update own sessions" ON sessions
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM programs WHERE id = sessions.program_id AND user_id = auth.uid())
  );

-- Session exercises: Access via session ownership
CREATE POLICY "Users can view own session exercises" ON session_exercises
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM sessions s
      JOIN programs p ON s.program_id = p.id
      WHERE s.id = session_exercises.session_id AND p.user_id = auth.uid()
    )
  );

-- Performance logs: User isolation
CREATE POLICY "Users can view own performance logs" ON performance_logs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create performance logs" ON performance_logs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Subscriptions: User isolation
CREATE POLICY "Users can view own subscription" ON subscriptions
  FOR SELECT USING (auth.uid() = user_id);

-- Payments: User isolation
CREATE POLICY "Users can view own payments" ON payments
  FOR SELECT USING (auth.uid() = user_id);

-- Notifications: User isolation
CREATE POLICY "Users can view own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications" ON notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- Admin users: Admin access only
CREATE POLICY "Admins can view admin users" ON admin_users
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

-- AI generation requests: User isolation
CREATE POLICY "Users can view own ai requests" ON ai_generation_requests
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create ai requests" ON ai_generation_requests
  FOR INSERT WITH CHECK (auth.uid() = user_id);
