from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import sqlite3
import json
import uuid
import os
from datetime import datetime

app = FastAPI(title="MANGAix Neural Backend", version="3.0.0")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_PATH = "mangaix.db"

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

# --- Models ---

class UserUpdate(BaseModel):
    id: str
    name: str
    email: str
    avatar: str
    xp: int
    characters: Optional[List[dict]] = None

class ProjectSave(BaseModel):
    project: dict
    userId: str

# --- Endpoints ---

@app.get("/api/user/health-check")
async def health_check():
    return {"status": "online", "engine": "FastAPI/Level3"}

@app.get("/api/user/{user_id}")
async def get_user(user_id: str):
    db = get_db()
    cursor = db.cursor()
    
    # Get user
    cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
    user_row = cursor.fetchone()
    
    if not user_row:
        raise HTTPException(status_code=404, detail="User not found")
        
    user_data = dict(user_row)
    
    # Get characters
    cursor.execute("SELECT * FROM characters WHERE userId = ?", (user_id,))
    char_rows = cursor.fetchall()
    
    characters = []
    for row in char_rows:
        char_dict = dict(row)
        char_dict["visualTraits"] = {
            "hair": char_dict["hair"],
            "eyes": char_dict["eyes"],
            "outfit": char_dict["outfit"],
            "archetype": char_dict["archetype"]
        }
        char_dict["dna"] = json.loads(char_dict["dna"])
        characters.append(char_dict)
        
    user_data["characters"] = characters
    user_data["creationHistory"] = [] # Placeholder for extended history
    
    db.close()
    return user_data

@app.post("/api/user")
async def create_or_update_user(user: UserUpdate):
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute(
        "INSERT OR REPLACE INTO users (id, name, email, avatar, xp) VALUES (?, ?, ?, ?, ?)",
        (user.id, user.name, user.email, user.avatar, user.xp)
    )
    
    if user.characters:
        for char in user.characters:
            traits = char.get("visualTraits", {})
            cursor.execute(
                """INSERT OR REPLACE INTO characters 
                (id, userId, name, description, hair, eyes, outfit, archetype, dna, avatarUrl) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (
                    char["id"], 
                    user.id, 
                    char["name"], 
                    char.get("description", ""),
                    traits.get("hair", ""),
                    traits.get("eyes", ""),
                    traits.get("outfit", ""),
                    traits.get("archetype", ""),
                    json.dumps(char.get("dna", {})),
                    char.get("avatarUrl", "")
                )
            )
            
    db.commit()
    db.close()
    return {"success": True}

@app.get("/api/projects/{user_id}")
async def get_projects(user_id: str):
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute("SELECT * FROM projects WHERE userId = ?", (user_id,))
    project_rows = cursor.fetchall()
    
    projects = []
    for row in project_rows:
        p_dict = dict(row)
        # Get panels
        cursor.execute("SELECT * FROM panels WHERE projectId = ? ORDER BY timestamp ASC", (p_dict["id"],))
        panel_rows = cursor.fetchall()
        p_dict["panels"] = [dict(r) for r in panel_rows]
        projects.append(p_dict)
        
    db.close()
    return projects

@app.post("/api/projects")
async def save_project(payload: ProjectSave):
    db = get_db()
    cursor = db.cursor()
    project = payload.project
    user_id = payload.userId
    
    metrics = project.get("neuralMetrics", {})
    cursor.execute(
        """INSERT OR REPLACE INTO projects 
        (id, userId, title, genre, mood, style, script, mainCharacterId, fidelity, cohesion) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            project["id"],
            user_id,
            project.get("title", ""),
            project.get("genre", ""),
            project.get("mood", ""),
            project.get("style", ""),
            project.get("script", ""),
            project.get("mainCharacterId", ""),
            metrics.get("fidelity", 0.0),
            metrics.get("cohesion", 0.0)
        )
    )
    
    # Refresh panels
    cursor.execute("DELETE FROM panels WHERE projectId = ?", (project["id"],))
    
    for panel in project.get("panels", []):
        cursor.execute(
            """INSERT INTO panels 
            (id, projectId, imageUrl, videoUrl, audioUrl, prompt, caption, timestamp, characterId, isMastered) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                panel["id"],
                project["id"],
                panel.get("imageUrl", ""),
                panel.get("videoUrl", ""),
                panel.get("audioUrl", ""),
                panel.get("prompt", ""),
                panel.get("caption", ""),
                panel.get("timestamp", int(datetime.now().timestamp() * 1000)),
                panel.get("characterId", ""),
                1 if panel.get("isMastered") else 0
            )
        )
        
    db.commit()
    db.close()
    return {"success": True}

@app.delete("/api/projects/{project_id}")
async def delete_project(project_id: str):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("DELETE FROM panels WHERE projectId = ?", (project_id,))
    cursor.execute("DELETE FROM projects WHERE id = ?", (project_id,))
    db.commit()
    db.close()
    return {"success": True}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=3001)
