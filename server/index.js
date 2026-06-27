import cors from 'cors';
import express from 'express';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ministers = JSON.parse(readFileSync(join(__dirname, 'data', 'ministers.json'), 'utf-8'));
const petitionsFile = join(__dirname, 'data', 'petitions.json');

function loadPetitions() {
  if (!existsSync(petitionsFile)) return [];
  return JSON.parse(readFileSync(petitionsFile, 'utf-8'));
}

function savePetitions(petitions) {
  writeFileSync(petitionsFile, JSON.stringify(petitions, null, 2));
}

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/categories', (_req, res) => {
  const categories = [...new Set(ministers.map((m) => m.category))].sort();
  res.json(categories);
});

app.get('/api/ministers', (req, res) => {
  const { category } = req.query;
  let result = ministers;
  if (category && category !== 'All') {
    result = ministers.filter((m) => m.category === category);
  }
  res.json(result);
});

app.get('/api/ministers/:id', (req, res) => {
  const minister = ministers.find((m) => m.id === req.params.id);
  if (!minister) return res.status(404).json({ error: 'Minister not found' });
  res.json(minister);
});

app.get('/api/petitions', (req, res) => {
  const { ministerId } = req.query;
  let petitions = loadPetitions();
  if (ministerId) {
    petitions = petitions.filter((p) => p.ministerId === ministerId);
  }
  res.json(petitions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

app.post('/api/petitions', (req, res) => {
  const { ministerId, authorName, authorEmail, title, body } = req.body;

  if (!ministerId || !authorName || !title || !body) {
    return res.status(400).json({ error: 'ministerId, authorName, title, and body are required' });
  }

  const minister = ministers.find((m) => m.id === ministerId);
  if (!minister) {
    return res.status(404).json({ error: 'Minister not found' });
  }

  const petition = {
    id: `pet-${Date.now()}`,
    ministerId,
    ministerName: minister.name,
    ministerCategory: minister.category,
    authorName: authorName.trim(),
    authorEmail: authorEmail?.trim() || '',
    title: title.trim(),
    body: body.trim(),
    createdAt: new Date().toISOString(),
  };

  const petitions = loadPetitions();
  petitions.push(petition);
  savePetitions(petitions);

  res.status(201).json(petition);
});

app.listen(PORT, () => {
  console.log(`CJP Petitions API running on http://localhost:${PORT}`);
});
