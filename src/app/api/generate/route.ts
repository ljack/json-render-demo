import { streamText } from "ai";
import { model } from "@/lib/model";
import { catalog } from "@/lib/catalog";

export async function POST(req: Request) {
  const { prompt, currentSpec, context } = await req.json();

  const systemPrompt = catalog.prompt({ mode: "standalone" });

  const messages: { role: "system" | "user" | "assistant"; content: string }[] =
    [{ role: "system", content: systemPrompt }];

  if (currentSpec && currentSpec.root) {
    messages.push({
      role: "assistant",
      content: JSON.stringify(currentSpec, null, 2),
    });
    messages.push({
      role: "user",
      content: `Refine the UI above based on this request: ${prompt}${context?.mode ? ` (Mode: ${context.mode})` : ""}`,
    });
  } else {
    messages.push({
      role: "user",
      content: `${prompt}${context?.mode ? ` (Mode: ${context.mode})` : ""}`,
    });
  }

  const result = streamText({
    model,
    messages,
    temperature: 0.7,
  });

  return result.toTextStreamResponse();
}
