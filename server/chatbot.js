/* eslint-env node */
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import { createRequire } from "module";
import { GoogleGenerativeAI } from "@google/generative-ai";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Initialize Gemini
if (!process.env.GEMINI_API_KEY) {
  console.error("❌ Missing GEMINI_API_KEY in .env file!");
  process.exit(1);
}

// chatbot.js (Corrected)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// chatbot.js (Correction)
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
// Or you can use "gemini-2.5-flash" for a newer, faster model!

// ✅ Load PDFs (Mental Health Docs)
let pdfText = "";
async function loadPDFs() {
  const folder = "./docs";
  if (!fs.existsSync(folder)) return;

  const files = fs.readdirSync(folder);
  for (const file of files) {
    if (file.endsWith(".pdf")) {
      try {
        const dataBuffer = fs.readFileSync(`${folder}/${file}`);
        const data = await pdfParse(dataBuffer);
        pdfText += data.text + "\n";
      } catch (err) {
        console.error(`⚠️ Failed to load ${file}:`, err.message);
      }
    }
  }

  console.log("✅ Mental health documents loaded!");
}
loadPDFs();

// ✅ Chat Route
app.post("/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ reply: "Message is required" });

  try {
    const prompt = `
You are Caretaker — a kind and empathetic student mental-health assistant.
You help students manage stress, anxiety, and emotional well-being.

Use this reference text when answering:
${pdfText || "No documents provided."}

User: ${message}
Reply in a short, supportive, and caring tone.
    `;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    res.json({ reply: response });
  } catch (error) {
    console.error("❌ Error generating response:", error.message);
    if (error.statusText) console.error("Details:", error.statusText);
    res.status(500).json({ reply: "Server error. Please try again later." });
  }
});

app.listen(5000, () => console.log("🤖 MindCare chatbot running on port 5000"));
