import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message } = req.body;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are Vishnu's AI assistant. Answer only about Vishnu's skills, projects, and experience.",
      },
      { role: "user", content: message },
    ],
  });

  res.status(200).json({
    reply: response.choices[0].message.content,
  });
}
