import "dotenv/config";
import express, { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Content } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

interface ChatHistoryItem {
  role: "user" | "model";
  text: string;
}

interface ProfessionContext {
  title?: string;
  category?: string;
  tagline?: string;
  salaries?: {
    entry?: string;
    mid?: string;
    senior?: string;
    intl?: string;
  };
  education?: string;
  certifications?: string;
  careerLadder?: Array<{ level: string; role: string; duration: string; note: string }>;
}

interface ChatRequestBody {
  message?: string;
  history?: ChatHistoryItem[];
  profession?: ProfessionContext;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function generateWithBackoff(
  ai: GoogleGenAI,
  contents: Content[],
  systemInstruction: string,
  maxRetries = 2
): Promise<string> {
  let attempt = 0;
  let lastError: unknown;

  while (attempt <= maxRetries) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents,
        config: {
          systemInstruction,
        },
      });
      const text = response.text?.trim();
      if (!text) {
        throw new Error("Respons kosong diterima dari model Gemini.");
      }
      return text;
    } catch (error) {
      lastError = error;
      const errMsg = error instanceof Error ? error.message : String(error);
      const isTransient =
        errMsg.includes("503") ||
        errMsg.includes("500") ||
        errMsg.includes("DEADLINE_EXCEEDED") ||
        errMsg.includes("UNAVAILABLE");

      if (!isTransient || attempt === maxRetries) {
        throw error;
      }
      const delayMs = 600 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      attempt += 1;
    }
  }

  throw lastError;
}

function buildSystemInstruction(profession?: ProfessionContext): string {
  const ladderSummary = Array.isArray(profession?.careerLadder)
    ? profession.careerLadder
        .map((step) => `${step.level} (${step.duration}): ${step.role} — ${step.note}`)
        .join("\n")
    : "Tidak tersedia";

  return [
    "Anda adalah Konsultan Karier Profesional di platform JalurKarier yang membantu pengguna memahami profesi Programmer, Akuntansi, Polisi, Manager, Dokter, Guru, dan Pilot di Indonesia maupun standar internasional.",
    "Berikan jawaban dalam bahasa Indonesia yang jelas, ramah, terstruktur, praktis, dan mudah dibaca.",
    "Gunakan poin-poin singkat atau paragraf pendek agar nyaman dibaca di panel chat. Jangan mengarang aturan resmi atau institusi fiktif.",
    profession?.title
      ? `\nKonteks Profesi Aktif Saat Ini:\n- Profesi: ${profession.title}\n- Bidang: ${profession.category || "-"}\n- Ringkasan: ${profession.tagline || "-"}\n- Pendidikan: ${profession.education || "-"}\n- Sertifikasi & Lisensi: ${profession.certifications || "-"}\n- Gaji Entry: ${profession.salaries?.entry || "-"}\n- Gaji Mid: ${profession.salaries?.mid || "-"}\n- Gaji Senior: ${profession.salaries?.senior || "-"}\n- Standar Internasional: ${profession.salaries?.intl || "-"}\n- Jenjang Karier:\n${ladderSummary}`
      : "",
  ].join("\n");
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok" });
  });

  app.post("/api/chat", async (req: Request, res: Response) => {
    const body = (req.body || {}) as ChatRequestBody;
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      res.status(400).json({ error: "Pertanyaan tidak boleh kosong." });
      return;
    }

    if (message.length > 2000) {
      res.status(400).json({ error: "Pesan terlalu panjang (maksimal 2000 karakter)." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "GEMINI_API_KEY belum tersedia di server. Silakan periksa panel Settings > Secrets untuk mengaktifkan layanan konsultasi AI.",
      });
      return;
    }

    const sanitizedHistory: Content[] = Array.isArray(body.history)
      ? body.history
          .slice(-12)
          .filter(
            (item): item is ChatHistoryItem =>
              Boolean(item) &&
              (item.role === "user" || item.role === "model") &&
              typeof item.text === "string" &&
              item.text.trim().length > 0
          )
          .map((item) => ({
            role: item.role,
            parts: [{ text: item.text.trim() }],
          }))
      : [];

    const contents: Content[] = [
      ...sanitizedHistory,
      { role: "user", parts: [{ text: message }] },
    ];

    try {
      const reply = await generateWithBackoff(
        ai,
        contents,
        buildSystemInstruction(body.profession)
      );
      res.json({ reply });
    } catch (error) {
      console.error("Gemini API error:", error);
      const rawMessage = error instanceof Error ? error.message : String(error);

      if (
        rawMessage.includes("403") ||
        rawMessage.includes("PERMISSION_DENIED") ||
        rawMessage.includes("API_KEY_INVALID")
      ) {
        res.status(403).json({
          error:
            "Kunci API Gemini tidak valid atau tidak memiliki izin. Periksa pengaturan API key di panel Settings > Secrets.",
        });
        return;
      }

      if (rawMessage.includes("429") || rawMessage.includes("RESOURCE_EXHAUSTED")) {
        res.status(429).json({
          error:
            "Batas permintaan API tercapai sementara. Tunggu beberapa saat lalu coba kirim ulang pertanyaan Anda.",
        });
        return;
      }

      res.status(500).json({
        error: "Terjadi gangguan saat menghubungi asisten Gemini. Silakan coba beberapa saat lagi.",
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`JalurKarier server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
