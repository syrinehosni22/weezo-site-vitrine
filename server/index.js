import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4000;
// Origines autorisées (le client est déployé séparément). Ex : "https://weezo.app,http://localhost:5173"
const ALLOWED_ORIGINS = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',').map((o) => o.trim()).filter(Boolean);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');
const NEWSLETTER_FILE = path.join(DATA_DIR, 'newsletter.json');

app.use(cors({ origin: ALLOWED_ORIGINS.includes('*') ? '*' : ALLOWED_ORIGINS }));
app.use(express.json({ limit: '50kb' }));

// --- Helpers -------------------------------------------------------------
async function readJson(file) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    return [];
  }
}
async function appendJson(file, entry) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const list = await readJson(file);
  list.push(entry);
  await fs.writeFile(file, JSON.stringify(list, null, 2));
}
const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// --- Contenu dynamique du site ------------------------------------------
app.get('/api/stats', (_req, res) => {
  res.json({
    stores: 120,
    products: '2M+',
    recognitionTime: '< 2 s',
    rating: 4.8,
  });
});

app.get('/api/stores', (_req, res) => {
  res.json([
    'JD Sports', 'Farfetch', 'Editorialist', 'Sneakin US',
    'Footwearstorm', 'Zalando', 'Courir', 'Foot Locker',
  ]);
});

// --- Formulaire de contact ----------------------------------------------
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !isEmail(email) || !message || message.length < 10) {
    return res.status(400).json({ ok: false, error: 'Merci de remplir correctement tous les champs.' });
  }
  await appendJson(CONTACTS_FILE, {
    name: String(name).slice(0, 100),
    email,
    message: String(message).slice(0, 2000),
    date: new Date().toISOString(),
  });
  res.json({ ok: true, message: 'Merci ! Notre équipe vous répondra très vite.' });
});

// --- Newsletter / liste d'attente ---------------------------------------
app.post('/api/newsletter', async (req, res) => {
  const { email } = req.body || {};
  if (!isEmail(email)) return res.status(400).json({ ok: false, error: 'Adresse e-mail invalide.' });
  const list = await readJson(NEWSLETTER_FILE);
  if (!list.some((e) => e.email === email)) {
    await appendJson(NEWSLETTER_FILE, { email, date: new Date().toISOString() });
  }
  res.json({ ok: true, message: 'Vous êtes inscrit(e) ! 🎉' });
});

// --- Santé + 404 API -----------------------------------------------------
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use((_req, res) => res.status(404).json({ ok: false, error: 'Route introuvable' }));

app.listen(PORT, () => console.log(`Weezo API prête sur http://localhost:${PORT} (CORS : ${ALLOWED_ORIGINS.join(', ')})`));
