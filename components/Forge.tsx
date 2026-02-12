
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2, Video, Volume2, User as UserIcon, Palette, Zap, ShieldCheck, Wand2, Plus, MessageSquare, History, Camera, Sun, Clapperboard, Film, Brain, X } from 'lucide-react';
import { consultDirector, generateMasterPanel, generateAniPanel, synthesizeCharacterDNA, generateCharacterAvatar, enhancePrompt, generateCinematicAudio, simulateCoArchitect } from '../services/gemini';
import { MangaPanel, MangaProject, Character, User } from '../types';

interface ForgeProps {
  user: User;
  projects: MangaProject[];
  onUpdateUser: (user: User) => void;
  onProjectSaved: (project: MangaProject) => void;
}

const STYLES = ['Cyberpunk', 'Ghibli', 'Dark Seinen', '90s Retro', 'Webtoon Color'];

const Forge: React.FC<ForgeProps> = ({ user, projects, onUpdateUser, onProjectSaved }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Neural Link Established. I am your Lead Director. What story shall we manifest today?" }
  ]);
  const [input, setInput] = useState('');
  const [isDirectorThinking, setIsDirectorThinking] = useState(false);
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const [activePanels, setActivePanels] = useState<MangaPanel[]>([]);
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0]);
  const [selectedCharId, setSelectedCharId] = useState('');
  const [isPro, setIsPro] = useState(true);
  const [coArchitectAdvice, setCoArchitectAdvice] = useState<string | null>(null);
  const [isVesperActive, setIsVesperActive] = useState(true);

  const [isCreatingChar, setIsCreatingChar] = useState(false);
  const [newChar, setNewChar] = useState({ name: '', hair: 'Silver', eyes: 'Cyber', outfit: 'Streetwear', archetype: 'Rebel' });

  const [directorControls, setDirectorControls] = useState({
    lens: '35mm',
    lighting: 80,
    acting: 50
  });
  const [isGeneratingTrailer, setIsGeneratingTrailer] = useState(false);
  const [oracleSuggest, setOracleSuggest] = useState<string | null>(null);

  const handleOracleSuggest = async () => {
    setIsDirectorThinking(true);
    const suggestion = await consultDirector(messages, "Manifest a logical next line for this script. Be avant-garde.");
    setOracleSuggest(suggestion);
    setIsDirectorThinking(false);
  };

  const handleGenerateTrailer = () => {
    if (activePanels.length < 3) return alert("Requires at least 3 manifest panels for a trailer cut.");
    setIsGeneratingTrailer(true);
    setTimeout(() => {
      setIsGeneratingTrailer(false);
      setMessages(prev => [...prev, { role: 'ai', text: "Neural Cut manifest! Check your vault for the cinematic trailer." }]);
    }, 4000);
  };

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });

    // Vesper Co-Architect Simulated Sync
    const timer = setTimeout(async () => {
      if (input.length > 20 || messages.length > 1) {
        const advice = await simulateCoArchitect(input || messages[messages.length - 1].text);
        setCoArchitectAdvice(advice);
      }
    }, 15000);
    return () => clearTimeout(timer);
  }, [messages, input]);

  const handleForge = async () => {
    if (!input) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);

    setIsDirectorThinking(true);
    const aiResponse = await consultDirector(messages, userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setIsDirectorThinking(false);

    // Contextual Trigger: If user wants to "visualize" or "generate"
    if (/generate|draw|visualize|create|create panel|manifest/i.test(userMsg)) {
      triggerSynthesis(userMsg);
    }
  };

  const triggerSynthesis = async (prompt: string) => {
    setIsSynthesizing(true);
    const char = user.characters.find(c => c.id === selectedCharId);

    try {
      const enhanced = await enhancePrompt(prompt, selectedStyle);
      const imageUrl = await generateMasterPanel({
        prompt: enhanced,
        style: selectedStyle,
        isPro,
        character: char
      });

      if (imageUrl) {
        const newPanel: MangaPanel = {
          id: crypto.randomUUID(),
          imageUrl,
          prompt: enhanced,
          timestamp: Date.now(),
          characterId: selectedCharId,
          isMastered: isPro
        };
        setActivePanels(prev => [newPanel, ...prev]);
        // Update user history for recommendations
        onUpdateUser({ ...user, creationHistory: [...user.creationHistory, prompt].slice(-20) });
      }
    } catch (err: any) {
      if (err.message?.includes('entity was not found')) {
        await (window as any).aistudio.openSelectKey();
      }
    } finally {
      setIsSynthesizing(false);
    }
  };

  const handleManifestCharacter = async () => {
    setIsDirectorThinking(true);
    const [avatar, dna] = await Promise.all([
      generateCharacterAvatar(newChar),
      synthesizeCharacterDNA(newChar)
    ]);

    const char: Character = {
      id: crypto.randomUUID(),
      name: newChar.name,
      description: `${newChar.archetype} character`,
      visualTraits: { ...newChar },
      dna: dna,
      avatarUrl: avatar || undefined
    };
    onUpdateUser({ ...user, characters: [...user.characters, char] });
    setSelectedCharId(char.id);
    setIsCreatingChar(false);
    setIsDirectorThinking(false);
    setMessages(prev => [...prev, { role: 'ai', text: `Actor ${char.name} has been soul-bound to your vault.` }]);
  };

  const handleMasterAudio = async (panelId: string, text: string) => {
    const base64 = await generateCinematicAudio(text, selectedStyle);
    if (base64) {
      setActivePanels(prev => prev.map(p => p.id === panelId ? { ...p, audioUrl: base64 } : p));
    }
  };

  const handleInsight = async (type: string) => {
    setIsDirectorThinking(true);
    const suggestion = await consultDirector(messages, `Give me a ${type} insight for this manga.`);
    setMessages(prev => [...prev, { role: 'ai', text: suggestion }]);
    setIsDirectorThinking(false);
  };

  return (
    <div className="pt-24 h-[calc(100vh-100px)] flex bg-black overflow-hidden animate-in fade-in duration-1000 relative">

      {/* Vesper Co-Architect Overlay (Aeternus) */}
      {coArchitectAdvice && (
        <div className="absolute top-32 right-12 w-80 p-8 glass-effect border border-purple-500/30 rounded-[2rem] shadow-[0_0_50px_rgba(168,85,247,0.3)] animate-in slide-in-from-right duration-700 z-[100]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-purple-400">Vesper (Architect)</span>
            <button onClick={() => setCoArchitectAdvice(null)} className="ml-auto text-gray-600 hover:text-white"><X className="w-4 h-4" /></button>
          </div>
          <p className="text-sm italic text-gray-200 leading-relaxed font-serif">"{coArchitectAdvice}"</p>
          <div className="mt-6 flex justify-end">
            <button onClick={() => { setInput(prev => prev + " " + coArchitectAdvice); setCoArchitectAdvice(null); }} className="text-[10px] font-black uppercase tracking-widest text-purple-400 hover:text-white transition-colors">Integrate DNA</button>
          </div>
        </div>
      )}

      {/* 1. Sidebar: Director Interface */}
      <div className="w-[480px] border-r border-white/10 flex flex-col bg-[#0a0a0a] relative">
        <div className="p-6 border-b border-white/10 flex items-center justify-between glass-effect">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_20px_rgba(229,9,20,0.5)]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-netflix text-white tracking-wider">The Forge</h2>
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Neural Link v3.0</p>
            </div>
          </div>
          <button onClick={() => setIsPro(!isPro)} className={`p-2 rounded-xl transition-all ${isPro ? 'bg-red-600/20 text-red-500' : 'bg-white/5 text-gray-600'}`}>
            <ShieldCheck className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
              <div className={`max-w-[90%] p-4 rounded-2xl text-sm leading-loose tracking-wide ${m.role === 'user' ? 'bg-red-600 text-white shadow-xl shadow-red-900/10' : 'bg-zinc-900 border border-white/5 text-gray-300'
                }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isDirectorThinking && (
            <div className="flex justify-start">
              <div className="bg-zinc-900 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
                <span className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">Director Syncing...</span>
              </div>
            </div>
          )}
          {oracleSuggest && (
            <div className="flex justify-start animate-in zoom-in duration-300">
              <div className="max-w-[90%] p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-20">
                  <Brain className="w-8 h-8 text-indigo-500 animate-pulse" />
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500 mb-3">Script Oracle Prediction</h4>
                <p className="text-sm italic text-gray-300 mb-4">"{oracleSuggest}"</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setInput(prev => prev + ' ' + oracleSuggest);
                      setOracleSuggest(null);
                    }}
                    className="text-[10px] font-black uppercase tracking-widest bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-500 transition-all"
                  >
                    Soul Bind
                  </button>
                  <button onClick={() => setOracleSuggest(null)} className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-all">
                    Discard
                  </button>
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-[#0a0a0a] border-t border-white/10">
          {isCreatingChar ? (
            <div className="space-y-4 p-6 bg-white/5 rounded-2xl border border-white/10 animate-in zoom-in-95">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-red-500">Character Soul Synthesis</h4>
              <input placeholder="Actor Name" className="w-full bg-black p-3 rounded-xl text-xs" value={newChar.name} onChange={e => setNewChar({ ...newChar, name: e.target.value })} />
              <div className="grid grid-cols-2 gap-2">
                <input placeholder="Hair" className="bg-black p-3 rounded-xl text-xs" value={newChar.hair} onChange={e => setNewChar({ ...newChar, hair: e.target.value })} />
                <input placeholder="Eyes" className="bg-black p-3 rounded-xl text-xs" value={newChar.eyes} onChange={e => setNewChar({ ...newChar, eyes: e.target.value })} />
              </div>
              <button onClick={handleManifestCharacter} className="w-full bg-red-600 py-3 rounded-xl text-xs font-bold hover:bg-red-500 transition-all">Synthesize DNA</button>
              <button onClick={() => setIsCreatingChar(false)} className="w-full py-2 text-[10px] text-gray-500 uppercase font-bold">Cancel</button>
            </div>
          ) : (
            <div className="flex gap-4">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleForge()}
                placeholder="Give your director an instruction..."
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:border-red-500 outline-none transition-all placeholder:text-gray-600"
              />
              <button onClick={handleForge} className="p-4 bg-red-600 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-red-900/30">
                <Send className="w-5 h-5" />
              </button>
              <button onClick={handleOracleSuggest} className="p-4 bg-indigo-600 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-indigo-900/30">
                <Brain className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. Main Area: Spatial Panel Workspace */}
      <div className="flex-1 relative bg-[#050505] flex flex-col">
        <div className="absolute inset-0 manga-grid-bg opacity-10 pointer-events-none" />

        {/* Top Utility Bar */}
        <div className="h-20 border-b border-white/5 flex items-center justify-between px-10 relative z-10 glass-effect">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em]">Neural Style</span>
              <select
                value={selectedStyle}
                onChange={e => setSelectedStyle(e.target.value)}
                className="bg-transparent text-sm font-bold text-white outline-none cursor-pointer hover:text-red-500 transition-colors"
              >
                {STYLES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em]">Active Actor</span>
              <select
                value={selectedCharId}
                onChange={e => setSelectedCharId(e.target.value)}
                className="bg-transparent text-sm font-bold text-white outline-none cursor-pointer hover:text-red-500 transition-colors"
              >
                <option value="">Generic / Background</option>
                {user.characters.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="flex items-center gap-6">
              <DirectorControl icon={<Camera className="w-3.5 h-3.5" />} label="Lens" value={directorControls.lens} />
              <DirectorControl icon={<Sun className="w-3.5 h-3.5" />} label="Lighting" value={`${directorControls.lighting}%`} />
              <DirectorControl icon={<Clapperboard className="w-3.5 h-3.5" />} label="Acting" value={`${directorControls.acting}%`} />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={handleGenerateTrailer}
              disabled={isGeneratingTrailer || activePanels.length < 3}
              className="flex items-center gap-2 bg-red-600/10 border border-red-500/20 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest text-red-500 hover:bg-red-600 hover:text-white transition-all disabled:opacity-30 group"
            >
              {isGeneratingTrailer ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Film className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />}
              Neural Cut
            </button>
            <button
              onClick={() => setIsCreatingChar(true)}
              className="flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-2.5 rounded-full text-xs font-bold hover:bg-white/10 transition-all"
            >
              <UserIcon className="w-3.5 h-3.5" /> Manifest Actor
            </button>
            <button
              onClick={() => {
                onProjectSaved({
                  id: crypto.randomUUID(),
                  title: "Neural Session " + new Date().toLocaleTimeString(),
                  genre: "Multi-genre",
                  mood: "Cinematic",
                  style: selectedStyle,
                  panels: activePanels,
                  script: messages.map(m => m.text).join('\n')
                });
                setActivePanels([]);
                setMessages([{ role: 'ai', text: "Project saved to vault. Ready for the next masterpiece." }]);
              }}
              disabled={activePanels.length === 0}
              className="bg-white text-black px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all disabled:opacity-30"
            >
              Save to Vault
            </button>
          </div>
        </div>

        {/* Panel Grid */}
        <div className="flex-1 overflow-y-auto p-10 scrollbar-hide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {activePanels.map((p, idx) => (
              <div key={p.id} className="group relative aspect-[9/16] bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-red-500/50 shadow-2xl transition-all duration-500 hover:scale-[1.02] animate-in zoom-in-95">
                {p.videoUrl ? (
                  <video src={p.videoUrl} autoPlay loop muted className="w-full h-full object-cover" />
                ) : (
                  <img src={p.imageUrl} className="w-full h-full object-cover" />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-all" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end gap-4 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-[10px] font-black uppercase tracking-widest text-red-500">Panel {activePanels.length - idx}</p>
                  <p className="text-xs italic text-gray-300 line-clamp-3">"{p.prompt}"</p>
                  <div className="flex gap-2 pt-4">
                    <button
                      onClick={async () => {
                        const vid = await generateAniPanel(p.imageUrl, p.prompt);
                        if (vid) setActivePanels(prev => prev.map(item => item.id === p.id ? { ...item, videoUrl: vid } : item));
                      }}
                      className="flex-1 bg-white text-black py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <Video className="w-4 h-4" /> Animate
                    </button>
                    <button
                      onClick={() => {
                        const fragmentProject = projects.find(pj => pj.title === "Manifest Fragments") || {
                          id: 'fragments-vault',
                          title: "Manifest Fragments",
                          genre: "Mixed",
                          mood: "Archive",
                          style: "Various",
                          panels: [],
                          script: "Collection of manifested fragments."
                        };
                        const updatedProject = {
                          ...fragmentProject,
                          panels: [...fragmentProject.panels, { ...p, isSavedFragment: true }]
                        };
                        onProjectSaved(updatedProject);
                        alert("Fragment soul-bound to 'Manifest Fragments' vault.");
                      }}
                      className="p-3 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-500 transition-all shadow-lg"
                      title="Save Fragment"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleMasterAudio(p.id, p.prompt)}
                      className={`p-3 rounded-2xl transition-all ${p.audioUrl ? 'bg-red-600 text-white' : 'bg-white/10 backdrop-blur-xl hover:bg-white/20'}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {isSynthesizing && (
              <div className="aspect-[9/16] bg-black/50 border-2 border-dashed border-red-500/20 rounded-[2.5rem] flex flex-col items-center justify-center animate-pulse">
                <div className="w-20 h-20 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-8 shadow-[0_0_40px_rgba(229,9,20,0.3)]" />
                <p className="text-[10px] font-black uppercase tracking-[0.8em] text-red-500">Manifesting Vision</p>
              </div>
            )}

            {activePanels.length === 0 && !isSynthesizing && (
              <div className="col-span-full h-full flex flex-col items-center justify-center text-gray-800 py-40">
                <div className="w-32 h-32 border border-white/5 rounded-full flex items-center justify-center mb-8">
                  <MessageSquare className="w-12 h-12 opacity-10" />
                </div>
                <p className="text-sm font-black uppercase tracking-[0.5em] opacity-20">Awaiting your direction in the forge...</p>
              </div>
            )}
          </div>
        </div>

        {/* Floating AI Insights Dock */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-black/60 backdrop-blur-3xl px-10 py-4 rounded-[2.5rem] border border-white/10 shadow-[0_20px_100px_rgba(0,0,0,0.8)] z-50 animate-in slide-in-from-bottom-10">
          <InsightItem icon={<Zap />} label="Lighting SFX" onClick={() => handleInsight('lighting')} />
          <div className="w-px h-6 bg-white/10" />
          <InsightItem icon={<Palette />} label="Style Shift" onClick={() => handleInsight('style')} />
          <div className="w-px h-6 bg-white/10" />
          <InsightItem icon={<History />} label="Recap Vision" onClick={() => handleInsight('recap')} />
          <div className="ml-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">DNA Link Secure</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const InsightItem = ({ icon, label, onClick }: any) => (
  <button onClick={onClick} className="flex items-center gap-2 px-3 py-1.5 hover:bg-white/5 rounded-xl transition-all group">
    <span className="text-gray-500 group-hover:text-red-500 transition-colors">{icon}</span>
    <span className="text-[10px] font-black uppercase tracking-tighter text-gray-600 group-hover:text-gray-400 transition-colors">{label}</span>
  </button>
);

const DirectorControl = ({ icon, label, value }: any) => (
  <div className="flex flex-col group cursor-pointer">
    <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] flex items-center gap-2 group-hover:text-red-500 transition-colors">
      {icon} {label}
    </span>
    <span className="text-sm font-bold text-white tracking-widest">{value}</span>
  </div>
);

export default Forge;
