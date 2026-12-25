import { expect, test } from "bun:test";
import { envFile, fields, problem, type Values } from "./envFile";

const required: Values = {
  API_ID: "1234567",
  API_HASH: "0123456789abcdef0123456789abcdef",
  BOT_TOKEN: "111:main",
  LOG_CHANNEL: "-1001234567890",
};
const field = (key: string) => fields.find((f) => f.key === key)!;
const check = (key: string, value: string, more: Values = {}) =>
  problem(field(key), { ...more, [key]: value });

test("writes the required values", () => {
  expect(envFile(required)).toBe(
    "API_ID=1234567\nAPI_HASH=0123456789abcdef0123456789abcdef\nBOT_TOKEN=111:main\nLOG_CHANNEL=-1001234567890\n",
  );
});

test("writes user IDs without spaces, the bot can't read them otherwise", () => {
  for (const typed of ["12, 34", "12 34", " 12,34, ", "12\n34"]) {
    expect(envFile({ ALLOWED_USERS: typed })).toBe("ALLOWED_USERS=12,34\n");
  }
  expect(check("ALLOWED_USERS", "12, 34")).toBeUndefined();
  expect(check("ALLOWED_USERS", "12, @someone")).toBeString();
});

test("numbers the extra bots", () => {
  expect(envFile({ MULTI_TOKENS: "222:a\n\n 333:b " })).toBe(
    "MULTI_TOKEN1=222:a\nMULTI_TOKEN2=333:b\n",
  );
});

test("finds wrong extra bots", () => {
  expect(check("MULTI_TOKENS", "222:a\n333:b", required)).toBeUndefined();
  expect(check("MULTI_TOKENS", "222:a\nhello", required)).toContain("Line 2");
  expect(check("MULTI_TOKENS", "222:a\n222:a", required)).toContain("twice");
  expect(check("MULTI_TOKENS", "111:main", required)).toContain("main bot");
  const many = Array.from({ length: 51 }, (_, i) => `${i}:a`).join("\n");
  expect(check("MULTI_TOKENS", many, required)).toContain("50");
});

test("leaves out empty and default values", () => {
  expect(envFile({ PORT: "8080", HOST: " ", DEV: "false" })).toBe("");
  expect(envFile({ PORT: "9000", DEV: "true" })).toBe("PORT=9000\nDEV=true\n");
});

test("removes the slash after the address, links would have two", () => {
  expect(envFile({ HOST: "https://a.example/" })).toBe(
    "HOST=https://a.example\n",
  );
});

test("only accepts what the bot accepts", () => {
  expect(check("API_ID", "")).toBeString();
  expect(check("API_ID", "12a")).toBeString();
  expect(check("API_HASH", "xyz")).toBeString();
  expect(check("BOT_TOKEN", "abc")).toBeString();
  expect(check("LOG_CHANNEL", "12345")).toBeString();
  expect(check("HOST", "a.example")).toBeString();
  expect(check("PORT", "70000")).toBeString();
  expect(check("HASH_LENGTH", "4")).toBeString();
  // the bot turns 0 into 3
  expect(check("STREAM_MAX_RETRIES", "0")).toBeString();
  // but here 0 means no limit
  expect(check("FLOOD_WAIT_MAX_RETRIES", "0")).toBeUndefined();
  expect(check("PORT", "")).toBeUndefined();
});
