
# Dreamscape Setup Guide

## Prerequisites
- Node.js (v18+)
- Supabase Project (URL and Key)
- Doubao/Volcengine API Key

## Setup Steps

### 1. Server Setup

Navigate to the server directory:
```bash
cd /Users/bytedance/.gemini/antigravity/scratch/dreamscape/server
```

Install dependencies:
```bash
npm install express cors dotenv @supabase/supabase-js openai
```

Configure `.env` (already created, verify values):
```bash
# Verify your keys here
cat .env
```

Initialize Database:
- Run the SQL commands in `server/schema.sql` in your Supabase SQL Editor.

Start the Server:
```bash
node index.js
```

### 2. Client Setup

Navigate to the client directory:
```bash
cd /Users/bytedance/.gemini/antigravity/scratch/dreamscape/client
```

Install dependencies:
```bash
npm install
```

Start the Frontend:
```bash
npm run dev
```

## Usage
- Open the frontend URL (usually http://localhost:5173).
- **Chat**: Talk to the "Dream Radio" assistant (powered by Doubao).
- **Memory**: View your dream journal (stored in Supabase).
- **Tracking**: See insights from your dreams.

## Troubleshooting
- If "npm command not found", ensure Node.js is installed and added to your PATH.
- Verify API keys in `server/.env`.
