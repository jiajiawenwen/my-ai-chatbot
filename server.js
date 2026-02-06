require('dotenv').config();
const express = require('express');
const OpenAI = require('openai');

const app = express();
app.use(express.json());

// 1. 初始化 AI 客服
const openai = new OpenAI({
  apiKey: process.env.API_KEY, 
  // 如果你用的是国内的 DeepSeek 或通义千问，这里通常还要加一个 baseURL
});

// 2. 接收前端消息的“路口”
app.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // 这里可以换成你想要的型号
      messages: [{ role: "user", content: message }],
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (error) {
    console.error("报错啦:", error.message);
    res.status(500).json({ error: "调用 AI 出错，检查一下你的 Key 或网络" });
  }
});

// 3. 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 服务器跑起来了！地址是 http://localhost:${PORT}`);
});
