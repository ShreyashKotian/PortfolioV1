import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy initialization of Gemini client
  let aiClient: GoogleGenAI | null = null;
  function getAI(): GoogleGenAI {
    if (!aiClient) {
      const key = process.env.GEMINI_API_KEY;
      if (!key) {
        throw new Error('Please configure your GEMINI_API_KEY in the settings to use the chatbot.');
      }
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // Chat memory (in a real app, use a DB to persist this. For now, in-memory)
  // We'll let the client send the conversation history to keep it stateless.

  app.post("/api/chat", async (req, res) => {
    try {
      const { history, message } = req.body;
      const ai = getAI();

      const contents = history ? history.map((msg: any) => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      })) : [];
      
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });
      
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: contents,
        config: {
          systemInstruction: "You are a helpful and professional AI assistant for Shreyash Kotian's portfolio website. Answer questions about his projects, skills, and experience enthusiastically. If you don't know the answer, just say so gracefully.",
        }
      });
      
      res.json({ text: response.text });

    } catch (error: any) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: error.message || "Something went wrong" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
