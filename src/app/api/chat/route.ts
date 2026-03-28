import { streamText } from "ai";
import { model } from "@/lib/model";
import { catalog } from "@/lib/catalog";

export async function POST(req: Request) {
  const { messages: chatMessages } = await req.json();

  const systemPrompt = catalog.prompt({
    mode: "inline",
    system: "You are a helpful UI assistant. When the user asks for a UI, generate it. You can also respond conversationally when no UI is needed.",
  });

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
