import { get_encoding } from "tiktoken";

const encoding = get_encoding("cl100k_base"); // 使用默认编码
const tokens = encoding.encode(
  "hello world this is the first test of tiktoken library"
);
console.log(tokens);
