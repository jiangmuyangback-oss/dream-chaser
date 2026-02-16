import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { supabase } from './supabase.js';
import OpenAI from 'openai';

// 加载环境变量
dotenv.config();

const app = express();

// 跨域配置 + JSON解析中间件
app.use(cors());
app.use(express.json());

// OpenAI (火山方舟) 配置 - 适配你的UUID Key
const openai = new OpenAI({
  apiKey: 'dummy',  // 占位符，火山通过Bearer认证
  baseURL: 'https://ark.cn-beijing.volces.com/api/v3',
  defaultHeaders: {
    'Authorization': `Bearer ${process.env.ARK_API_KEY}`
  }
});

// ========== 接口路由 ==========
// GET /api/dreams - 获取所有梦境记录
app.get('/api/dreams', async (req, res) => {
  const { data, error } = await supabase
    .from('dreams')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

// POST /api/dreams - 创建新的梦境记录
app.post('/api/dreams', async (req, res) => {
  const { date, title, content, mood, tags, imageUrl, analysis, questions } = req.body;

  const { data, error } = await supabase
    .from('dreams')
    .insert([
      { date, title, content, mood, tags, image_url: imageUrl, analysis, questions }
    ])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.status(201).json(data[0]);
});

// POST /api/chat - 梦境助手聊天接口
app.post('/api/chat', async (req, res) => {
  const { history, message } = req.body;

  try {
    const messages = [
      { role: 'system', content: '你是一个温柔、神秘的梦境收音机助手。你的任务是引导用户说出他们的梦境，并在交谈中给予共情。保持回答简短、优雅且富有诗意。' },
      ...history,
      { role: 'user', content: message }
    ];

    // 调用火山方舟AI
    const completion = await openai.chat.completions.create({
      model: process.env.ARK_MODEL_ID,
      messages: messages,
    });

    // 返回reply字段（匹配前端预期）
    res.json({ reply: completion.choices[0].message.content });
  } catch (error) {
    console.error('AI调用错误:', error);
    res.status(500).json({ error: 'Failed to chat with AI', detail: error.message });
  }
});

// POST /api/analyze - 梦境解析接口
app.post('/api/analyze', async (req, res) => {
  const { dreamContent } = req.body;

  try {
    const completion = await openai.chat.completions.create({
      model: process.env.ARK_MODEL_ID,
      messages: [
        { role: 'system', content: '你是一个专业的梦境解析师。' },
        {
          role: 'user', content: `请根据以下梦境内容，给出一个唯美、具有心理学深度的解析。内容包括：1. 简短标题 2. 深度分析 3. 三个引导性问题及回答示例（以第一人称语气）。
        
        梦境内容: ${dreamContent}
        
        请直接返回 JSON 格式，不要包含 Markdown 代码块标记。格式如下：
        {
          "title": "标题",
          "analysis": "深度分析",
          "questions": [
            { "q": "问题1", "a": "回答1" },
            { "q": "问题2", "a": "回答2" },
            { "q": "问题3", "a": "回答3" }
          ]
        }` }
      ],
    });

    let responseText = completion.choices[0].message.content;
    // 清理可能的Markdown代码块
    responseText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();

    const analysis = JSON.parse(responseText || "{}");
    res.json(analysis);
  } catch (error) {
    console.error('梦境解析错误:', error);
    res.status(500).json({ error: 'Failed to analyze dream', details: error.message });
  }
});

// ========== 唯一启动逻辑：固定7777端口 ==========
const PORT = 7777;
app.listen(PORT, (err) => {
  if (err) {
    console.error('❌ 服务启动失败:', err);
    return;
  }
  console.log(`✅ 后端服务启动成功，端口：${PORT}`);
  console.log(`👉 前端API地址请配置：http://localhost:${PORT}/api`);
});