-- Create user_resumes table to store resume data
CREATE TABLE IF NOT EXISTS public.user_resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  user_name TEXT NOT NULL,
  user_email TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_content TEXT NOT NULL,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.user_resumes ENABLE ROW LEVEL SECURITY;

-- Create policies for CRUD operations
-- Users can only view their own resumes
CREATE POLICY "Users can view own resumes"
  ON public.user_resumes
  FOR SELECT
  USING (user_id = current_setting('request.jwt.claim.sub', true));

-- Users can insert their own resumes
CREATE POLICY "Users can insert own resumes"
  ON public.user_resumes
  FOR INSERT
  WITH CHECK (user_id = current_setting('request.jwt.claim.sub', true));

-- Users can update their own resumes
CREATE POLICY "Users can update own resumes"
  ON public.user_resumes
  FOR UPDATE
  USING (user_id = current_setting('request.jwt.claim.sub', true));

-- Users can delete their own resumes
CREATE POLICY "Users can delete own resumes"
  ON public.user_resumes
  FOR DELETE
  USING (user_id = current_setting('request.jwt.claim.sub', true));

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_user_resumes_user_id ON public.user_resumes(user_id);
