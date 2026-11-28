import express, { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const MODEL_NAME = "gemini-4-hydrogen";

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY_MISSING");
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

function sanitizeText(value: unknown, maxLen = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function sanitizeStringArray(value: unknown, maxItems = 12, maxLen = 500): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    .slice(0, maxItems)
    .map((item) => item.trim().slice(0, maxLen));
}

function handleGeminiError(res: Response, error: unknown): void {
  const message = error instanceof Error ? error.message : String(error);
  if (message === "GEMINI_API_KEY_MISSING") {
    res.status(503).json({
      error: "Kunci API Gemini belum dikonfigurasikan pada pelayan. Sila tetapkan GEMINI_API_KEY dalam Settings > Secrets.",
    });
    return;
  }
  if (message.includes("API_KEY_INVALID") || message.includes("PERMISSION_DENIED") || message.includes("403")) {
    res.status(403).json({
      error: "Kunci API Gemini tidak sah atau tiada kebenaran. Sila semak GEMINI_API_KEY dalam Settings > Secrets.",
    });
    return;
  }
  if (message.includes("RESOURCE_EXHAUSTED") || message.includes("429")) {
    res.status(429).json({
      error: "Had permintaan API dicapai buat sementara waktu. Sila cuba sebentar lagi.",
    });
    return;
  }
  console.error("Gemini API error:", message);
  res.status(500).json({
    error: "Penjanaan AI gagal dilaksanakan. Sila semak sambungan dan cuba semula.",
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok" });
  });

  // 1. Generate Dimensi 1 Learning Profile items (Objektif Pembelajaran, Kriteria Kejayaan, Tema Antara Disiplin / EMK)
  app.post("/api/rph/generate-profile", async (req: Request, res: Response) => {
    try {
      const subject = sanitizeText(req.body?.subject, 120);
      const gradeLevel = sanitizeText(req.body?.gradeLevel, 80);
      const institutionCategory = sanitizeText(req.body?.institutionCategory, 80);
      const bidang = sanitizeStringArray(req.body?.bidang);
      const tajuk = sanitizeStringArray(req.body?.tajuk);
      const standardKandungan = sanitizeStringArray(req.body?.standardKandungan);
      const standardPembelajaran = sanitizeStringArray(req.body?.standardPembelajaran);
      const language = req.body?.language === "English" ? "English" : "Bahasa Melayu";
      const target = sanitizeText(req.body?.target, 40) || "all";

      if (!subject || !gradeLevel) {
        res.status(400).json({ error: "Mata Pelajaran dan Aras Kelas diperlukan." });
        return;
      }

      const ai = getGeminiClient();

      const prompt = [
        `Generate Malaysian ${institutionCategory || "Sekolah"} KSSR/KSSM RPH Dimensi 1 (Pengetahuan) items.`,
        `Language: ${language}`,
        `Subject: ${subject}`,
        `Grade Level: ${gradeLevel}`,
        bidang.length ? `Bidang Pembelajaran: ${bidang.join("; ")}` : "",
        tajuk.length ? `Tajuk Pembelajaran: ${tajuk.join("; ")}` : "",
        standardKandungan.length ? `Standard Kandungan: ${standardKandungan.join("; ")}` : "",
        standardPembelajaran.length ? `Standard Pembelajaran: ${standardPembelajaran.join("; ")}` : "",
        `Focus requested: ${target}`,
        "",
        "Requirements:",
        "- objektifPembelajaran: 2 to 3 measurable SMART learning objectives starting with 'Pada akhir pengajaran dan pembelajaran, murid dapat:' (or English equivalent 'By the end of the lesson, pupils will be able to:').",
        "- kriteriaKejayaan: 2 to 3 concrete pupil success criteria starting with 'Murid berjaya sekiranya dapat...' (or 'Pupils succeed if they can...').",
        "- temaAntaraDisiplin: 2 to 3 concise Cross-Curricular Elements (EMK / Tema Antara Disiplin - Literasi & Proses) relevant to the topic (e.g., Teknologi Maklumat dan Komunikasi (TMK), Kelestarian Alam Sekitar, Nilai Murni, Keusahawanan, Kreativiti dan Inovasi, Literasi Numerasi).",
      ]
        .filter(Boolean)
        .join("\n");

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            "You are an expert Malaysian Ministry of Education (KPM) instructional designer specializing in the ASIE Model (CIDS) and KSSR/KSSM DSKP curriculum standards. Produce clear, practical, classroom-ready outputs strictly in the requested language.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              objektifPembelajaran: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Measurable learning objectives aligned with DSKP.",
              },
              kriteriaKejayaan: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Observable student success criteria.",
              },
              temaAntaraDisiplin: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Interdisciplinary themes, literacy, process, and EMK elements.",
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json({
        objektifPembelajaran: sanitizeStringArray(parsed.objektifPembelajaran, 6, 400),
        kriteriaKejayaan: sanitizeStringArray(parsed.kriteriaKejayaan, 6, 400),
        temaAntaraDisiplin: sanitizeStringArray(parsed.temaAntaraDisiplin, 6, 200),
      });
    } catch (error) {
      handleGeminiError(res, error);
    }
  });

  // 2. Aktiviti Janaan AI Modal (matches CIDS MIW9 "Aktiviti Janaan AI - Membantu secara efektif")
  app.post("/api/rph/generate-activity", async (req: Request, res: Response) => {
    try {
      const subject = sanitizeText(req.body?.subject, 120);
      const gradeLevel = sanitizeText(req.body?.gradeLevel, 80);
      const activityTitle = sanitizeText(req.body?.activityTitle, 120) || "Aktiviti PdPc";
      const durationMinutes = Math.min(Math.max(Number(req.body?.durationMinutes) || 20, 5), 180);
      const charLimit = Math.min(Math.max(Number(req.body?.charLimit) || 600, 150), 3000);
      const instruction = sanitizeText(req.body?.instruction, 600);
      const language = req.body?.language === "English" ? "English" : "Bahasa Melayu";

      const tajuk = sanitizeStringArray(req.body?.tajuk);
      const standardPembelajaran = sanitizeStringArray(req.body?.standardPembelajaran);
      const objektif = sanitizeStringArray(req.body?.objektif);
      const competencies = sanitizeStringArray(req.body?.competencies);
      const studentAbility = sanitizeText(req.body?.studentAbility, 160);
      const targetSlot = req.body?.targetSlot === "catatan" ? "catatan" : "pemudahcaraan";

      if (!subject || !gradeLevel) {
        res.status(400).json({ error: "Mata Pelajaran dan Tahap diperlukan untuk penjanaan AI." });
        return;
      }

      const ai = getGeminiClient();

      const prompt = [
        `Generate a classroom-ready ${targetSlot === "catatan" ? "Catatan / BBM / Nilai / Pembezaan notes" : "Pemudahcaraan & Pelibatan Pelajar (Teacher Facilitation & Student Engagement)"} section for a Malaysian ASIE RPH lesson.`,
        `Mata Pelajaran: ${subject}`,
        `Tahap: ${gradeLevel}`,
        `Fasa / Adegan Pengajaran: ${activityTitle} (${durationMinutes} minit)`,
        tajuk.length ? `Tajuk: ${tajuk.join("; ")}` : "",
        standardPembelajaran.length ? `Standard Pembelajaran: ${standardPembelajaran.join("; ")}` : "",
        objektif.length ? `Objektif Pembelajaran: ${objektif.join("; ")}` : "",
        competencies.length ? `Kompetensi ASIE (Dimensi 2/3/4): ${competencies.join("; ")}` : "",
        studentAbility ? `Aras Keupayaan Murid: ${studentAbility}` : "",
        instruction ? `Arahan Tambahan Guru: ${instruction}` : "",
        `Bahasa Output: ${language}`,
        `Strict Character Limit: MAXIMUM ${charLimit} characters total (including spaces and line breaks).`,
        "",
        "Formatting Guidelines:",
        "- Write concise, numbered or bulleted actionable classroom steps (Guru membimbing..., Murid menjalankan...).",
        "- Naturally weave in PAK-21 / KBAT / the listed ASIE competencies where relevant.",
        "- Do NOT include markdown headings (#), disclaimers, or preamble. Output ONLY the ready-to-paste lesson content within the character limit.",
      ]
        .filter(Boolean)
        .join("\n");

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: `You are CIDS ASIE AI Assistant helping Malaysian teachers write concise, practical RPH lesson plan activities. Strictly keep your response under ${charLimit} characters and strictly write in ${language}.`,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      let text = (response.text ?? "").trim();
      if (text.length > charLimit) {
        const sliced = text.slice(0, charLimit);
        const lastBoundary = Math.max(sliced.lastIndexOf("\n"), sliced.lastIndexOf(". "));
        text = lastBoundary > charLimit * 0.6 ? sliced.slice(0, lastBoundary + 1).trim() : sliced.trim();
      }

      res.json({
        content: text,
        charCount: text.length,
        charLimit,
      });
    } catch (error) {
      handleGeminiError(res, error);
    }
  });

  // 3. Menilai (Evaluate): Generate Penilaian Murid (PBD) & Refleksi Guru draft
  app.post("/api/rph/generate-evaluation", async (req: Request, res: Response) => {
    try {
      const subject = sanitizeText(req.body?.subject, 120);
      const gradeLevel = sanitizeText(req.body?.gradeLevel, 80);
      const tajuk = sanitizeStringArray(req.body?.tajuk);
      const standardPembelajaran = sanitizeStringArray(req.body?.standardPembelajaran);
      const objektif = sanitizeStringArray(req.body?.objektif);
      const totalStudents = Math.min(Math.max(Number(req.body?.totalStudents) || 30, 1), 100);
      const language = req.body?.language === "English" ? "English" : "Bahasa Melayu";

      if (!subject || !gradeLevel) {
        res.status(400).json({ error: "Mata Pelajaran dan Tahap diperlukan." });
        return;
      }

      const ai = getGeminiClient();

      const prompt = [
        `Generate the MENILAI (Evaluate) section for a Malaysian ASIE RPH lesson plan.`,
        `Language: ${language}`,
        `Subject: ${subject}, Grade: ${gradeLevel}, Class Size: ${totalStudents} students`,
        tajuk.length ? `Tajuk: ${tajuk.join("; ")}` : "",
        standardPembelajaran.length ? `Standard Pembelajaran: ${standardPembelajaran.join("; ")}` : "",
        objektif.length ? `Objektif: ${objektif.join("; ")}` : "",
        "",
        "Return JSON with:",
        "- bahanPenilaian: Practical PBD (Pentaksiran Bilik Darjah) assessment tasks, formative questions, and Tahap Penguasaan (TP1-TP6) observation indicators.",
        "- refleksiTemplate: A realistic ready-to-fill teacher reflection template referencing the class size (e.g., __ / " + totalStudents + " murid mencapai objektif...) plus follow-up enrichment/remedial action.",
      ]
        .filter(Boolean)
        .join("\n");

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            "You are an expert Malaysian KPM educator specializing in Pentaksiran Bilik Darjah (PBD) and ASIE lesson evaluation.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              bahanPenilaian: {
                type: Type.STRING,
                description: "PBD assessment methods, formative check items, and TP observation indicators.",
              },
              refleksiTemplate: {
                type: Type.STRING,
                description: "Structured teacher reflection template with mastery counts and intervention notes.",
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json({
        bahanPenilaian: sanitizeText(parsed.bahanPenilaian, 3000),
        refleksiTemplate: sanitizeText(parsed.refleksiTemplate, 1500),
      });
    } catch (error) {
      handleGeminiError(res, error);
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Perancang RPH ASIE server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
