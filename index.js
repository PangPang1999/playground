import OpenAI from "openai";

const OPENAI_API_KEY = "";

// 创建 OpenAI 客户端
const client = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

const stream = await client.responses.create({
  model: "gpt-4.1",
  input: "Write a story about a robot",
  temperature: 0.7,
  max_output_tokens: 250,
  stream: true, // 传 `stream: true` 获得异步可迭代对象。
});

// Async iterable stream
for await (const event of stream) {
  // console.log(event);
  // 执行后，会发现，需要的内容为每个event的delta属性
  // 并非每一个event都有delta属性，需要进行判空
  // 此外为避免按单词输出，需要使用process.stdout.write

  // 该输出方式接近平时使用的GPT的回复方式，即“边出边看”
  event.delta && process.stdout.write(event.delta);
}

// 执行: node index.js
