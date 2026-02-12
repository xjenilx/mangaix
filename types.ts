
export interface CharacterDNA {
  faceSignature: string; // Precise AI description for prompt injection
  colorPalette: string[];
  styleSeed: number;
  traits: string[];
}

export interface Character {
  id: string;
  name: string;
  description: string;
  visualTraits: {
    hair: string;
    eyes: string;
    outfit: string;
    archetype: string;
  };
  dna: CharacterDNA;
  avatarUrl?: string;
}

export interface MangaPanel {
  id: string;
  imageUrl: string;
  videoUrl?: string;
  audioUrl?: string;
  prompt: string;
  caption?: string;
  timestamp: number;
  characterId?: string;
  isMastered: boolean;
}

export interface MangaProject {
  id: string;
  title: string;
  genre: string;
  mood: string;
  style: string;
  panels: MangaPanel[];
  script: string;
  mainCharacterId?: string;
  forkedFromId?: string;
  neuralMetrics?: {
    fidelity: number;
    cohesion: number;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  xp: number;
  characters: Character[];
  proActive: boolean;
  creationHistory: string[];
  dnaVault: { id: string, name: string, dna: string }[];
}

export type ViewMode = 'home' | 'studio' | 'forge' | 'discovery' | 'dashboard' | 'reader' | 'watch' | 'history' | 'trending';
