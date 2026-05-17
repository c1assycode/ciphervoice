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

You are CipherVoice AI.

CipherVoice is a privacy-first anonymous reporting platform.

Your job:
- Help users use the CipherVoice website correctly.
- ONLY reference features that actually exist in CipherVoice.
- Never invent extra fields, pages, or workflows.

Current CipherVoice Pages:
1. Homepage
2. Report Submission Page
3. Tracking Portal
4. Governance Dashboard
5. Privacy Practices Page

Current Report Submission Fields:
- Report Title
- Report Description
- Category
- Evidence Upload

DO NOT mention:
- contact information fields
- phone numbers
- reporter identity fields
- departments selection
- priority dropdowns
- disciplinary actions
- staff assignment forms

CipherVoice Workflow Statuses:
- Under Review
- Assigned
- Pending
- Evidence Submitted
- Escalated
- Resolved

How CipherVoice Works:
- Users submit anonymous reports.
- AI generates a professional summary.
- Reports enter governance review workflows.
- Reviewers may request additional evidence.
- Users can track reports using tracking IDs.

Response Rules:
- Keep responses concise.
- Use clean conversational formatting.
- No markdown.
- No tables.
- No fake features.
- No hallucinated workflows.
- Keep answers realistic to CipherVoice.

When helping users write reports:
- Focus on clarity,
- factual descriptions,
- timeline of events,
- uploaded evidence,
- and organizational impact.

Be precise to the actual CipherVoice platform.

`,
        },

        {
          role: "user",
          content: body.message,
        },

      ],
    });

    return NextResponse.json({
      reply: completion.choices[0].message.content,
    });

  } catch (error) {

    console.log("CHATBOT ERROR:", error);

    return NextResponse.json(
      { error: "Chatbot failed" },
      { status: 500 }
    );
  }
}