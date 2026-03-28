import { streamText } from "ai";
import { model } from "@/lib/model";
import { catalog } from "@/lib/catalog";

export async function POST(req: Request) {
  const { messages: chatMessages } = await req.json();

  const systemPrompt = `You are a helpful UI assistant. You can respond with both text and UI components.

When the user asks for a UI, generate it using the json-render spec format.
Wrap your UI spec in a code block starting with \`\`\`jsonui and ending with \`\`\`.
You can include conversational text before and/or after the UI spec.

${catalog.prompt({ mode: "inline" })}

Important: When generating UI, always wrap the JSON spec in a \`\`\`jsonui code fence.
Outside the code fence, write normal conversational text.`;

  const messages: { role: "system" | "user" | "assistant"; content: string }[] =
    [
      { role: "system", content: systemPrompt },
      ...chatMessages,
    ];

  const result = streamText({
    model,
    messages,
    temperature: 0.7,
  });

  return result.toTextStreamResponse();
}
