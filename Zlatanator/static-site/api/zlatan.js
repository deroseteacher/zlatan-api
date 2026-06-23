import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  const { text } = req.body;

  const completion = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "system",
        content:
          "Rewrite everything as if Zlatan Ibrahimović is speaking. Be confident, boastful, and humorous."
      },
      {
        role: "user",
        content: text
      }
    ]
  });

  res.status(200).json({
    result: completion.choices[0].message.content
  });
}