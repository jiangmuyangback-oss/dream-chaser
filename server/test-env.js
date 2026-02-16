import { config } from 'dotenv';
config(); // 加载.env

console.log('===== .env 配置检查 =====');
console.log('ARK_API_KEY是否存在：', process.env.ARK_API_KEY ? '✅ 是' : '❌ 否');
console.log('ARK_API_KEY格式：', process.env.ARK_API_KEY?.startsWith('sk-') ? '✅ 正确（sk-开头）' : '❌ 错误（不是sk-开头）');
console.log('ARK_MODEL_ID是否存在：', process.env.ARK_MODEL_ID ? '✅ 是' : '❌ 否');
console.log('SUPABASE_URL是否存在：', process.env.SUPABASE_URL ? '✅ 是' : '❌ 否');
console.log('PORT是否存在：', process.env.PORT ? '✅ 是' : '❌ 否');
