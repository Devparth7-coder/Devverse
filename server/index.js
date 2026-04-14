import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { profile, projects, skillTree } from "../shared/portfolio.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 8787;
const hasOpenAIKey = Boolean(process.env.OPENAI_API_KEY);

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const portfolioContext = `
Portfolio owner:
${profile.name} - ${profile.title}
Summary: ${profile.summary}
Core skills: ${profile.skills.join(", ")}
Hiring angle: ${profile.hirePitch}

Projects:
${projects
  .map(
    (project) => `- ${project.name} (${project.type})
  Summary: ${project.summary}
  Stack/signals: ${project.stack.join(", ")}
  GitHub: ${project.github}
  Live: ${project.live || "Not provided"}`
  )
  .join("\n")}

Skill categories:
${skillTree
  .map(
    (group) =>
      `- ${group.category}: ${group.nodes
        .map((node) => `${node.label} ${node.value}/100`)
        .join(", ")}`
  )
  .join("\n")}
`;

function localPortfolioAnswer(question = "") {
  const normalized = question.toLowerCase();

  if (normalized.includes("hire") || normalized.includes("why")) {
    return `${profile.name} is worth hiring because he combines AI product thinking with hands-on full-stack execution. His projects show he can build useful tools, explain data clearly, and ship interactive experiences instead of stopping at prototypes.`;
  }

  if (normalized.includes("project") || normalized.includes("explain")) {
    return projects
      .map((project) => `${project.name}: ${project.summary}`)
      .join("\n\n");
  }

  if (normalized.includes("skill")) {
    return skillTree
      .map(
        (group) =>
          `${group.category}: ${group.nodes.map((node) => node.label).join(", ")}`
      )
      .join("\n");
  }

  return `I can answer questions about ${profile.name}'s projects, skills, and hiring fit. Try asking "Explain his projects" or "Why hire him?"`;
}

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, service: "DevVerse API" });
});

app.post("/api/chat", async (request, response) => {
  const messages = Array.isArray(request.body?.messages) ? request.body.messages : [];
  const latestMessage = messages.at(-1)?.content || "";

  if (!latestMessage.trim()) {
    return response.status(400).json({ error: "Message content is required." });
  }

  if (!hasOpenAIKey) {
    return response.json({
      reply: localPortfolioAnswer(latestMessage),
      mode: "local"
    });
  }

  try {
    const openAIResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5.2",
        input: [
          {
            role: "developer",
            content:
              "You are DevVerse, a concise portfolio guide for Dev Parth. Use only the provided context. Be specific, warm, and hiring-focused when relevant."
          },
          {
            role: "user",
            content: `${portfolioContext}\n\nConversation:\n${messages
              .map((message) => `${message.role}: ${message.content}`)
              .join("\n")}\n\nAnswer the latest question.`
          }
        ]
      })
    });

    if (!openAIResponse.ok) {
      throw new Error(`OpenAI API request failed with ${openAIResponse.status}`);
    }

    const completion = await openAIResponse.json();

    response.json({
      reply:
        completion.output_text ||
        "I could not generate a response right now, but Dev's project context is loaded.",
      mode: "openai"
    });
  } catch (error) {
    console.error("OpenAI chat error:", error);
    response.status(500).json({
      error: "The AI guide is temporarily offline. Please try again shortly."
    });
  }
});

app.listen(port, () => {
  console.log(`DevVerse API listening on http://localhost:${port}`);
});
