
import React, { useState, useEffect } from 'react';
import { Sparkles, Image as ImageIcon, FileText, Send, Loader2, Wand2, User as UserIcon, Palette, MapPin, Zap, ShieldCheck, Video, Volume2 } from 'lucide-react';
import { generateMangaScript, generateMasterPanel, enhancePrompt, generateCharacterAvatar, generateAniPanel, generateCharacterSoul, generateCinematicAudio } from '../services/gemini';
import { MangaPanel, MangaProject, Character, User } from '../types';

interface CreatorStudioProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onProjectSaved: (project: MangaProject) => void;
  remixProject?: MangaProject | null;
  onClearRemix?: () => void;
}

const STYLES = ['Cyberpunk', 'Ghibli-esque', '90s Retro Shonen', 'Dark Seinen', 'Webtoon Color', 'Classic B&W Manga'];
const PRESETS = ['Neon Tokyo Alley', 'Ancient Temple Ruins', 'Cloudy High School Roof', 'Deep Space Nebula', 'Enchanted Elven Forest'];

const CreatorStudio: React.FC<CreatorStudioProps> = ({ user, onUpdateUser, onProjectSaved, remixProject, onClearRemix }) => {
  const [prompt, setPrompt] = useState('');
  const [genre, setGenre] = useState('Shonen');
  const [mood, setMood] = useState('Epic');
  const [selectedStyle, setSelectedStyle] = useState('Cinematic Anime');
  const [selectedPreset, setSelectedPreset] = useState('Neo Tokyo');
  const [panels, setPanels] = useState<MangaPanel[]>([]);
  const [script, setScript] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [isCreatingChar, setIsCreatingChar] = useState(false);
  const [selectedCharId, setSelectedCharId] = useState('');
  const [newChar, setNewChar] = useState({ name: '', hair: '', eyes: '', outfit: 'Samurai Gear', archetype: 'Hero' });

  useEffect(() => {
    if (remixProject) {
      setPrompt(remixProject.panels[0]?.prompt || '');
      setSelectedStyle(remixProject.style);
      setPanels(remixProject.panels);
      setScript(remixProject.script);
      if (onClearRemix) onClearRemix();
    } else {
      // Auto-Draft Recovery
      const draft = localStorage.getItem('mangaix_studio_draft');
      if (draft) {
        const parsed = JSON.parse(draft);
        setPrompt(parsed.prompt || '');
        setScript(parsed.script || '');
      }
    }
  }, [remixProject]);

  useEffect(() => {
    localStorage.setItem('mangaix_studio_draft', JSON.stringify({ prompt, script }));
  }, [prompt, script]);

  /**
   * Manifests a character with both an avatar and AI-generated DNA for consistency.
   */
  const handleCreateChar = async () => {
    setIsCreatingChar(true);
    const [avatar, dna] = await Promise.all([
      generateCharacterAvatar(newChar),
      generateCharacterSoul(newChar)
    ]);

    const char: Character = {
      id: crypto.randomUUID(),
      name: newChar.name,
      description: `${newChar.archetype} with ${newChar.hair} hair`,
      visualTraits: { ...newChar },
      dna: dna, // Fixed: Added DNA to fulfill type requirements
      avatarUrl: avatar || undefined
    };
    onUpdateUser({ ...user, characters: [...user.characters, char] });
    setSelectedCharId(char.id);
    setIsCreatingChar(false);
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);

    const char = user.characters.find(c => c.id === selectedCharId);
    const finalPrompt = `${selectedPreset}: ${prompt}`;

    try {
      const [newScript, imageUrl] = await Promise.all([
        generateMangaScript(prompt, genre, mood, char?.name),
        generateMasterPanel({ prompt: finalPrompt, style: selectedStyle, isPro, character: char })
      ]);

      setScript(newScript);
      if (imageUrl) {
        setPanels([{
          id: crypto.randomUUID(),
          imageUrl,
          prompt: finalPrompt,
          timestamp: Date.now(),
          characterId: selectedCharId
        }]);
      }
    } catch (err: any) {
      if (err.message?.includes("entity was not found")) {
        await (window as any).aistudio.openSelectKey();
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAnimate = async (id: string) => {
    const panel = panels.find(p => p.id === id);
    if (!panel) return;
    const vid = await generateAniPanel(panel.imageUrl, panel.prompt);
    if (vid) setPanels(prev => prev.map(p => p.id === id ? { ...p, videoUrl: vid } : p));
  };

  const handleMasterAudio = async (panelId: string, text: string) => {
    const base64 = await generateCinematicAudio(text, selectedStyle);
    if (base64) {
      setPanels(prev => prev.map(p => p.id === panelId ? { ...p, audioUrl: base64 } : p));
    }
  };

  return (
    <div className="max-w-7xl mx-auto pt-28 pb-20 px-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Advanced Config Sidebar */}
        <div className="lg:col-span-4 space-y-6">

          {/* Character Lab */}
          <div className="bg-[#141414] border border-white/10 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-red-500 mb-6 flex items-center gap-2">
              <UserIcon className="w-4 h-4" /> Character Lab
            </h3>

            <div className="space-y-4">
              <select
                className="w-full bg-black border border-white/10 p-3 rounded-xl text-sm outline-none focus:border-red-500 transition-all"
                value={selectedCharId}
                onChange={(e) => setSelectedCharId(e.target.value)}
              >
                <option value="">No Character / Original</option>
                {user.characters.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>

              <button
                onClick={() => setIsCreatingChar(!isCreatingChar)}
                className="w-full py-2 border border-dashed border-white/20 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
              >
                {isCreatingChar ? 'Cancel' : '+ New Character Seed'}
              </button>

              {isCreatingChar && (
                <div className="space-y-3 p-4 bg-white/5 rounded-2xl border border-white/5 animate-in zoom-in-95 duration-300">
                  <input placeholder="Name" className="w-full bg-black p-2 rounded-lg text-xs" value={newChar.name} onChange={e => setNewChar({ ...newChar, name: e.target.value })} />
                  <div className="grid grid-cols-2 gap-2">
                    <input placeholder="Hair" className="bg-black p-2 rounded-lg text-xs" value={newChar.hair} onChange={e => setNewChar({ ...newChar, hair: e.target.value })} />
                    <input placeholder="Eyes" className="bg-black p-2 rounded-lg text-xs" value={newChar.eyes} onChange={e => setNewChar({ ...newChar, eyes: e.target.value })} />
                  </div>
                  <button
                    onClick={handleCreateChar}
                    disabled={!newChar.name}
                    className="w-full bg-red-600 py-2 rounded-lg text-xs font-bold hover:bg-red-500"
                  >
                    Manifest Character
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Style & Environment */}
          <div className="bg-[#141414] border border-white/10 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-blue-500 mb-6 flex items-center gap-2">
              <Palette className="w-4 h-4" /> Style Library
            </h3>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {STYLES.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedStyle(s)}
                  className={`p-2 rounded-xl text-[10px] font-bold border transition-all ${selectedStyle === s ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/5 text-gray-500'}`}
                >
                  {s}
                </button>
              ))}
              {user.dnaVault.map(dna => (
                <button
                  key={dna.id}
                  onClick={() => setSelectedStyle(dna.dna)}
                  className={`p-2 rounded-xl text-[10px] font-bold border truncate transition-all ${selectedStyle === dna.dna ? 'border-red-500 bg-red-500/10 text-white' : 'border-red-500/20 text-red-400 bg-red-950/20'}`}
                  title={dna.name}
                >
                  🔒 {dna.name}
                </button>
              ))}
            </div>

            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-green-500 mb-6 flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Scene Presets
            </h3>
            <select
              value={selectedPreset}
              onChange={e => setSelectedPreset(e.target.value)}
              className="w-full bg-black border border-white/10 p-3 rounded-xl text-sm outline-none"
            >
              {PRESETS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          {/* Pro Mastering Toggle */}
          <div className="bg-gradient-to-r from-red-600/20 to-transparent p-6 rounded-3xl border border-red-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className={`w-5 h-5 ${isPro ? 'text-red-500' : 'text-gray-600'}`} />
              <div>
                <p className="text-xs font-black uppercase tracking-widest">Mastering Mode</p>
                <p className="text-[10px] text-gray-500">2K Resolution + Pro Models</p>
              </div>
            </div>
            <button
              onClick={() => setIsPro(!isPro)}
              className={`w-12 h-6 rounded-full transition-all relative ${isPro ? 'bg-red-600' : 'bg-zinc-800'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isPro ? 'left-7' : 'left-1'}`} />
            </button>
          </div>

          <button
            onClick={() => {
              onProjectSaved({
                id: crypto.randomUUID(),
                title: "Studio Creation " + new Date().toLocaleTimeString(),
                genre,
                mood,
                style: selectedStyle,
                panels: panels,
                script: script
              });
              setPanels([]);
              setScript('');
              setPrompt('');
            }}
            disabled={panels.length === 0}
            className="w-full bg-white text-black py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-green-600 hover:text-white transition-all disabled:opacity-30"
          >
            Save Result to Vault
          </button>
        </div>

        {/* Main Creation Zone */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-[#141414] border border-white/10 rounded-3xl p-8 flex flex-col min-h-[600px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Zap className="w-40 h-40 text-red-500" />
            </div>

            <div className="relative z-10 flex-1 flex flex-col">
              <div className="mb-8">
                <label className="text-xs font-black uppercase tracking-[0.4em] text-gray-500 mb-4 block">Manifestation Seed</label>
                <div className="relative">
                  <textarea
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    placeholder="Describe the action... e.g., 'Drawing a sword while lightning strikes behind him'"
                    className="w-full bg-black border border-white/10 rounded-2xl p-6 text-lg outline-none focus:border-red-500 transition-all h-32 resize-none"
                  />
                  <button
                    onClick={async () => setPrompt(await enhancePrompt(prompt, selectedStyle))}
                    className="absolute bottom-4 right-4 p-2 bg-red-600 rounded-full hover:scale-110 transition-transform shadow-lg"
                  >
                    <Wand2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {panels.map((p, idx) => (
                  <div key={p.id} className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
                    {p.videoUrl ? (
                      <video src={p.videoUrl} autoPlay loop muted className="w-full h-full object-cover" />
                    ) : (
                      <img src={p.imageUrl} className="w-full h-full object-cover" />
                    )}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all p-6 flex flex-col justify-end gap-3">
                      <button
                        onClick={() => handleAnimate(p.id)}
                        className="bg-white text-black py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Video className="w-4 h-4" /> Ani-Panel (Veo)
                      </button>
                      <button
                        onClick={() => handleMasterAudio(p.id, p.prompt)}
                        className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${p.audioUrl ? 'bg-red-600 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
                      >
                        <Volume2 className="w-4 h-4" /> Audio Sync
                      </button>
                    </div>
                  </div>
                ))}
                {isGenerating && (
                  <div className="aspect-[9/16] bg-black/50 border-2 border-dashed border-red-500/20 rounded-2xl flex flex-col items-center justify-center animate-pulse">
                    <Loader2 className="w-10 h-10 text-red-500 animate-spin mb-4" />
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-500">Dreaming...</p>
                  </div>
                )}
              </div>

              <div className="mt-auto">
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt}
                  className="w-full py-5 bg-[#e50914] rounded-2xl font-black text-xl uppercase tracking-[0.2em] shadow-[0_0_50px_rgba(229,9,20,0.3)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                >
                  {isGenerating ? 'Synthesizing Neural Data...' : 'Ignite Neural Engine'}
                </button>
              </div>
            </div>
          </div>

          {script && (
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl animate-in fade-in duration-500">
              <h4 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500 mb-6 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Director's Cut
              </h4>
              <div className="prose prose-invert max-w-none text-gray-400 text-sm leading-loose">
                {script.split('\n').map((line, i) => <p key={i}>{line}</p>)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatorStudio;
