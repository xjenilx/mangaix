
import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3001;
const db = new Database('mangaix.db');

app.use(cors());
app.use(express.json());

// Initialize Database Schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT,
    email TEXT,
    avatar TEXT,
    xp INTEGER DEFAULT 1250,
    proActive BOOLEAN DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    userId TEXT,
    title TEXT,
    genre TEXT,
    mood TEXT,
    style TEXT,
    script TEXT,
    mainCharacterId TEXT,
    fidelity REAL,
    cohesion REAL,
    FOREIGN KEY(userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS panels (
    id TEXT PRIMARY KEY,
    projectId TEXT,
    imageUrl TEXT,
    videoUrl TEXT,
    audioUrl TEXT,
    prompt TEXT,
    caption TEXT,
    timestamp INTEGER,
    characterId TEXT,
    isMastered BOOLEAN,
    FOREIGN KEY(projectId) REFERENCES projects(id)
  );

  CREATE TABLE IF NOT EXISTS characters (
    id TEXT PRIMARY KEY,
    userId TEXT,
    name TEXT,
    description TEXT,
    hair TEXT,
    eyes TEXT,
    outfit TEXT,
    archetype TEXT,
    dna TEXT,
    avatarUrl TEXT,
    FOREIGN KEY(userId) REFERENCES users(id)
  );
`);

// Initialize Database Schema
// ... tables ...

// --- API Endpoints ---
app.get('/api/user/health-check', (req, res) => res.json({ status: 'online' }));

app.get('/api/user/:id', (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
    if (user) {
        const characters = db.prepare('SELECT * FROM characters WHERE userId = ?').all(user.id);
        res.json({
            ...user, characters: characters.map(c => ({
                ...c,
                visualTraits: { hair: c.hair, eyes: c.eyes, outfit: c.outfit, archetype: c.archetype },
                dna: JSON.parse(c.dna)
            }))
        });
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

app.post('/api/user', (req, res) => {
    const { id, name, email, avatar, xp, characters } = req.body;
    const insert = db.prepare('INSERT OR REPLACE INTO users (id, name, email, avatar, xp) VALUES (?, ?, ?, ?, ?)');
    insert.run(id, name, email, avatar, xp || 1250);

    if (characters && Array.isArray(characters)) {
        const insertChar = db.prepare('INSERT OR REPLACE INTO characters (id, userId, name, description, hair, eyes, outfit, archetype, dna, avatarUrl) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
        characters.forEach(char => {
            insertChar.run(
                char.id,
                id,
                char.name,
                char.description,
                char.visualTraits.hair,
                char.visualTraits.eyes,
                char.visualTraits.outfit,
                char.visualTraits.archetype,
                JSON.stringify(char.dna),
                char.avatarUrl
            );
        });
    }
    res.json({ success: true });
});

app.patch('/api/user/:id/xp', (req, res) => {
    const { xp } = req.body;
    db.prepare('UPDATE users SET xp = ? WHERE id = ?').run(xp, req.params.id);
    res.json({ success: true });
});

app.get('/api/projects/:userId', (req, res) => {
    const projects = db.prepare('SELECT * FROM projects WHERE userId = ?').all(req.params.userId);
    const detailedProjects = projects.map(p => {
        const panels = db.prepare('SELECT * FROM panels WHERE projectId = ? ORDER BY timestamp ASC').all(p.id);
        return { ...p, panels };
    });
    res.json(detailedProjects);
});

app.post('/api/projects', (req, res) => {
    const { project, userId } = req.body;

    const insertProject = db.prepare('INSERT OR REPLACE INTO projects (id, userId, title, genre, mood, style, script, mainCharacterId, fidelity, cohesion) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    insertProject.run(
        project.id,
        userId,
        project.title,
        project.genre,
        project.mood,
        project.style,
        project.script,
        project.mainCharacterId,
        project.neuralMetrics?.fidelity || 0,
        project.neuralMetrics?.cohesion || 0
    );

    db.prepare('DELETE FROM panels WHERE projectId = ?').run(project.id);

    const insertPanel = db.prepare('INSERT INTO panels (id, projectId, imageUrl, videoUrl, audioUrl, prompt, caption, timestamp, characterId, isMastered) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    project.panels.forEach(panel => {
        insertPanel.run(panel.id, project.id, panel.imageUrl, panel.videoUrl, panel.audioUrl, panel.prompt, panel.caption, panel.timestamp, panel.characterId, panel.isMastered ? 1 : 0);
    });

    res.json({ success: true });
});

app.delete('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    db.prepare('DELETE FROM panels WHERE projectId = ?').run(id);
    db.prepare('DELETE FROM projects WHERE id = ?').run(id);
    res.json({ success: true });
});

app.post('/api/characters', (req, res) => {
    const { character, userId } = req.body;
    const insert = db.prepare('INSERT OR REPLACE INTO characters (id, userId, name, description, hair, eyes, outfit, archetype, dna, avatarUrl) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    insert.run(
        character.id,
        userId,
        character.name,
        character.description,
        character.visualTraits.hair,
        character.visualTraits.eyes,
        character.visualTraits.outfit,
        character.visualTraits.archetype,
        JSON.stringify(character.dna),
        character.avatarUrl
    );
    res.json({ success: true });
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Backend manifesting at http://0.0.0.0:${port}`);
});
