require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const app = express();

app.use(express.json());
app.use(cors());

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.get("/about", (req, res) => {
  res.send("This is about page endpoint!");
});

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body.messages.slice(-10);
    const geminiMessages = messages.map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    }));
    const response = await ai.models.generateContentStream({
      model: "gemini-3.5-flash-lite",
      contents: geminiMessages,
    });
    //res.send(response.text);
    res.setHeader("Content-Type", "text/plain");
    res.setHeader("Cache-Control", "no-cache");
    for await (const chunk of response) {
      res.write(chunk.text);
    }
    res.end();
  } catch (error) {
  console.error("Gemini API error:", error);

  if (!res.headersSent) {
    res.status(500).send("Something went wrong. Please try again.");
  } else {
    res.end();
  }
}
});

app.listen(PORT, () => {
  console.log(`server is running in a Port ${PORT}`);
});
