import OpenAI from "openai";

const OPENAI_API_KEY = "";

// 创建 OpenAI 客户端
const client = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

const responses = await client.responses.create({
  model: "gpt-4.1",
  input: "Write a story about a robot",
  temperature: 0.7,
  max_output_tokens: 50,
});

console.log(responses);

// 执行: node index.js
