import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,

  baseURL: "https://openrouter.ai/api/v1",
});

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const completion = await openai.chat.completions.create({

      model: "openai/gpt-oss-20b:free",

      messages: [

    {
        role: "system",

        content: `
    You are an AI governance assistant for CipherVoice.

    Your task:
    - Generate SHORT professional summaries.
    - Keep output under 120 words.
    - Use clean institutional language.
    - DO NOT use markdown.
    - DO NOT use bullet points.
    - DO NOT use headings.
    - DO NOT use stars or formatting symbols.
    - Make the summary concise and readable for organizational reviewers.

    Focus on:
    - type of incident
    - possible impact
    - recommended reviewer attention
    `,
    },

    {
        role: "user",
        content: body.report,
    },

    ],
    });

    return NextResponse.json({
      summary: completion.choices[0].message.content,
    });

  } catch (error) {

    console.log("OPENROUTER ERROR:", error);

    return NextResponse.json(
      { error: "AI summarization failed" },
      { status: 500 }
    );
  }
}