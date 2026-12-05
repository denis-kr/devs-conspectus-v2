---
title: "AI"
id: "ai"
description: "AI LLM"
date: "Dec-04-2026"
tags: ["ai", "llm"]
author: "Denis K"
authorRole: "Software Engineer"
authorImg: "https://dummyimage.com/400x400/000/fff"
---

## LLM

The core of an LLM is its "weights": billions of numbers stored in files. Training is the process of adjusting those numbers until the model gets good at predicting the next word. Sonnet and Opus are examples of LLMs. If the same company builds two models the same way and at the same time, the bigger one is usually smarter. More numbers give it more room to store knowledge and handle complex reasoning. That's why Opus beats Sonnet on hard tasks.

Some companies publish their model files (the "huge file of numbers") for anyone to download. Well-known examples are Llama (Meta), Mistral, Qwen (Alibaba), Gemma (Google), and DeepSeek. Once you've downloaded one, it runs completely on your own computer, with no internet and no data sent anywhere.

ChatGPT, Claude Code is not the same as LLM, it is a product that has LLM inside of it.

The **tokenizer** turns your text into numbers (tokens) on the way in, and turns tokens back into text on the way out.

An **inference engine** is software that runs a trained LLM to produce outputs. The tokenizer is one part of it, but most of its work is running the model efficiently.

Each time you send a message, the model starts from zero. It doesn't keep anything from earlier requests. The model can only work with what you give it, so good context means better answers.

The model's earlier replies have to be sent back too. Otherwise it only sees part of the conversation and doesn't know what it already said.

Usually the app does this, not you. In ChatGPT or Claude, the app quietly resends the whole history for you every time. If you build your own app with the API, then you (the developer) have to do it yourself by sending a list of messages, like:

```js
[
  { role: "user", content: "Hi, my name is Alex" },
  { role: "assistant", content: "Nice to meet you, Alex!" },
  { role: "user", content: "What's my name?" },
];
```

If you sent only the last message, the model would have no idea your name is Alex.

This also means the history grows with every message, so each request gets bigger and costs more tokens. Once it gets too long for the context window, apps cut or summarize the oldest parts.

When you store a conversation in code, each message gets a role that tells the model who said it. The system role holds the instructions that shape the whole conversation, like what the model's job is, what tone to use and what rules to follow. It usually appears once at the start, and the end user doesn't normally see it. The user role is for everything the person types, like their questions and requests. The assistant role is for the model's own replies. Every time you send a new request, you include the system message plus all the earlier user and assistant messages in order. That way the model can read the whole conversation as if it remembered it, even though it really starts from zero each time.

```js
[
  {
    role: "system",
    content: "You are a friendly tutor. Explain things simply.",
  },
  { role: "user", content: "What is a token?" },
  { role: "assistant", content: "A token is a small chunk of text..." },
];
```

What **temperature** is: when an LLM writes, it picks one token at a time. For each step it has a list of possible next tokens, each with a probability. Temperature controls how adventurous that pick is:

- **Low** (like 0–0.3): it almost always takes the most likely token. Answers are more predictable and repeatable, which suits code, facts and data extraction.
- **High** (like 1+): less likely tokens get picked more often. Answers are more varied and creative, but also more random and error-prone.

Think of it as a "creativity vs. safety" dial for word choice.

Maximum length (called **max_tokens** in Claude's API) is a cap on how long Claude's answer can be.
It's counted in tokens, not words. A token is a chunk of text, roughly ¾ of an English word, so 1,000 tokens is about 750 words. If you set it to 100, Claude stops after about 75 words, even mid-sentence. If you want a shorter or longer message, say it in the prompt. In Claude's API it's required. You must send max_tokens with every request, so you always control it. Thinking counts too. If you use extended thinking, the model's thinking tokens also count toward max_tokens. Set it too low and Claude can run out of room before it even starts the actual answer.

Why you "should" control it, in short:

- Cost: you pay per output token.
- Speed: longer answers take longer.
- Safety net: it stops runaway or looping answers.

## Tools

Tools (also called function calling or tool use) let an LLM do things beyond writing text, like checking the weather, searching the web, querying your database or sending an email.

The key idea: the model never runs anything itself. It can only write text. When it wants to use a tool, it writes a structured request saying "please call this tool with these inputs." Your code runs the tool and sends the result back, and the model uses that result to write its answer.

How it works, step by step:

- You describe the tools. In your API request, you list the available tools with a name, a description of what each does, and the inputs it needs (as a JSON schema).
- The user asks something. For example: "What's the weather in Minsk?"
- The model decides whether it needs a tool. It knows it can't know today's weather, so instead of answering it replies with a tool call, like get_weather({ city: "Minsk" }).
- Your code runs the tool. You call a real weather API and get the result, say "-3°C, snowing."
- You send the result back. You add it to the conversation as a tool result message and call the model again.
- The model writes the final answer: "It's -3°C and snowing in Minsk right now."

What the tool definition looks like (Claude's API format):

```json
{
  "name": "get_weather",
  "description": "Get the current weather for a city",
  "input_schema": {
    "type": "object",
    "properties": {
      "city": { "type": "string", "description": "City name" }
    },
    "required": ["city"]
  }
}
```

The description matters a lot. The model reads it to decide when to use the tool and what to pass in, so write it clearly, like documentation for a new teammate.

Common uses:

- Getting fresh or private data: web search, your database, a user's orders.
- Taking actions: sending emails, creating calendar events, updating records.
- Being accurate: a calculator or running code instead of the model guessing at math.
- Structured output: you can define a tool just to force the model to return clean JSON in a set shape.

**Agents** are just this in a loop: the model calls a tool, reads the result, calls another tool, and keeps going until the task is done. Coding assistants that read files, run tests and fix bugs work this way.

Things to keep in mind:

- Validate inputs. The model can send wrong or unexpected arguments, so treat them like user input.
- Be careful with actions. For risky things (payments, deleting data, sending messages), add a confirmation step.
- Tools use tokens. Tool definitions and results go into the context window, so many tools or huge results cost more.
