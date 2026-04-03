-- Create chat conversations table
CREATE TABLE public.chat_conversations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create chat messages table
CREATE TABLE public.chat_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  conversation_id UUID REFERENCES public.chat_conversations(id) ON DELETE CASCADE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create sensor analysis results table
CREATE TABLE public.sensor_analyses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  image_url TEXT,
  fault_detected BOOLEAN NOT NULL,
  fault_description TEXT,
  recommendations TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create premium subscriptions table
CREATE TABLE public.premium_subscriptions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  plan_type TEXT NOT NULL CHECK (plan_type IN ('basic', 'pro', 'enterprise')),
  status TEXT NOT NULL CHECK (status IN ('active', 'cancelled', 'expired')) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL
);

-- Enable RLS
ALTER TABLE public.chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sensor_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.premium_subscriptions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for chat_conversations
CREATE POLICY "Users can view their own conversations"
  ON public.chat_conversations FOR SELECT
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can create conversations"
  ON public.chat_conversations FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update their own conversations"
  ON public.chat_conversations FOR UPDATE
  USING (auth.uid() = user_id OR user_id IS NULL);

-- RLS Policies for chat_messages
CREATE POLICY "Users can view messages in their conversations"
  ON public.chat_messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.chat_conversations
      WHERE id = chat_messages.conversation_id
      AND (user_id = auth.uid() OR user_id IS NULL)
    )
  );

CREATE POLICY "Users can create messages in their conversations"
  ON public.chat_messages FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.chat_conversations
      WHERE id = chat_messages.conversation_id
      AND (user_id = auth.uid() OR user_id IS NULL)
    )
  );

-- RLS Policies for sensor_analyses
CREATE POLICY "Users can view their own analyses"
  ON public.sensor_analyses FOR SELECT
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can create their own analyses"
  ON public.sensor_analyses FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- RLS Policies for premium_subscriptions
CREATE POLICY "Users can view their own subscription"
  ON public.premium_subscriptions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own subscription"
  ON public.premium_subscriptions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own subscription"
  ON public.premium_subscriptions FOR UPDATE
  USING (auth.uid() = user_id);

-- Create updated_at trigger
CREATE TRIGGER update_chat_conversations_updated_at
  BEFORE UPDATE ON public.chat_conversations
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Insert sample chat data
INSERT INTO public.chat_conversations (id, user_id, title, created_at) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', NULL, 'AQI Information', now() - interval '2 days'),
  ('550e8400-e29b-41d4-a716-446655440002', NULL, 'Health Precautions', now() - interval '1 day');

INSERT INTO public.chat_messages (conversation_id, role, content, created_at) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'user', 'What is the current AQI in Delhi?', now() - interval '2 days'),
  ('550e8400-e29b-41d4-a716-446655440001', 'assistant', 'Based on the latest data, Delhi currently has an AQI of 287, which falls in the "Poor" category. This means the air quality is unhealthy for everyone. I recommend staying indoors, using air purifiers, and wearing N95 masks if you must go outside.', now() - interval '2 days' + interval '30 seconds'),
  ('550e8400-e29b-41d4-a716-446655440002', 'user', 'What precautions should I take when AQI is above 200?', now() - interval '1 day'),
  ('550e8400-e29b-41d4-a716-446655440002', 'assistant', 'When AQI exceeds 200, you should: 1) Avoid outdoor activities, especially exercise 2) Keep windows closed 3) Use air purifiers indoors 4) Wear N95 masks when going outside 5) Stay hydrated. People with respiratory issues should be extra cautious and consult their doctor if symptoms worsen.', now() - interval '1 day' + interval '45 seconds');