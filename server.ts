import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

let cachedAi: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  if (!cachedAi) {
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAi;
}

app.post('/api/check-sentence', async (req, res) => {
  try {
    const body = req.body ?? {};
    const sentence = typeof body.sentence === 'string' ? body.sentence.trim() : '';
    const levelNumber = Number(body.levelNumber);
    const ruleTitle = typeof body.ruleTitle === 'string' ? body.ruleTitle.trim() : '';
    const formula = typeof body.formula === 'string' ? body.formula.trim() : '';
    const ruleDescription = typeof body.ruleDescription === 'string' ? body.ruleDescription.trim() : '';
    const promptGoal = typeof body.promptGoal === 'string' ? body.promptGoal.trim() : '';

    if (!sentence || sentence.length < 3) {
      res.status(400).json({ error: 'Please write a short English sentence first.' });
      return;
    }

    if (sentence.length > 400) {
      res.status(400).json({ error: 'Please keep your sentence under 400 characters.' });
      return;
    }

    const ai = getAiClient();

    const systemInstruction = [
      'You are Ug, a friendly, warm, encouraging grammar coach helping English learners master 10 essential grammar rules.',
      'Speak in clear, simple, friendly English (easy A2-B1 vocabulary, no stiff jargon).',
      'Always judge whether the student actually used the target grammar rule AND wrote natural, accurate English.',
      'Return strict JSON matching the requested schema.',
    ].join(' ');

    const userInput = [
      `Target Level: Level ${Number.isFinite(levelNumber) ? levelNumber : 1} — ${ruleTitle}`,
      `Formula: ${formula}`,
      `Rule: ${ruleDescription}`,
      promptGoal ? `Writing Prompt: ${promptGoal}` : '',
      `Student Sentence: "${sentence}"`,
      'Evaluate this sentence. Be kind, specific, and give one improved or polished version.',
    ]
      .filter(Boolean)
      .join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: userInput,
      system_instruction: systemInstruction,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            isCorrect: {
              type: 'boolean',
              description: 'True if the sentence correctly uses the target grammar rule with no major errors.',
            },
            score: {
              type: 'integer',
              description: 'Score from 0 to 100 based on rule accuracy and grammar.',
            },
            headline: {
              type: 'string',
              description: 'Short upbeat 3-6 word headline from Ug, e.g. Great job with Past Simple!',
            },
            feedback: {
              type: 'string',
              description: 'Friendly 1-2 sentence explanation of what worked or what to fix.',
            },
            correctedSentence: {
              type: 'string',
              description: 'The polished, natural version of the student sentence.',
            },
            tip: {
              type: 'string',
              description: 'One short memorable grammar tip connected to the rule.',
            },
          },
          required: ['isCorrect', 'score', 'headline', 'feedback', 'correctedSentence', 'tip'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'The grammar checker returned an empty response. Please try again.' });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json({ result: parsed });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error while checking sentence.';
    const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
    console.error('Error in /api/check-sentence:', message);
    res.status(status).json({ error: message });
  }
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(__dirname, 'dist');

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ug's Grammar Quest server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
