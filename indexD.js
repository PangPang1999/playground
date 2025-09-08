import OpenAI from "openai";

const DeepSeek_API_Key = "";
const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: DeepSeek_API_Key,
});

const stream = await client.chat.completions.create({
  model: "deepseek-chat",
  messages: [{ role: "user", content: "写一个关于机器人的故事" }],
  temperature: 0.7,
  max_tokens: 250,
  stream: true, // 开启流式
});

// 遍历流式响应
for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content || "");
}

// 执行: node indexD.js
