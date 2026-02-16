
-- Create dreams table
create table if not exists public.dreams (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  date text not null, -- Storing as text for simplicity to match frontend "YYYY-MM-DD" or similar, or could use date type
  title text not null,
  content text not null,
  mood text,
  tags text[], -- Array of strings
  image_url text, -- AI generated image URL
  analysis text, -- JSON string or text analysis
  questions jsonb -- Store Q&A as JSONB
);

-- Enable Row Level Security (RLS)
alter table public.dreams enable row level security;

-- Create a policy that allows anyone to read/insert/update/delete for this demo
-- IN PRODUCTION: You would restrict this to authenticated users
create policy "Public Access"
on public.dreams
for all
using (true);
