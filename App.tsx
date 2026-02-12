
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CreatorStudio from './components/CreatorStudio';
import DiscoveryHub from './components/DiscoveryHub';
import Forge from './components/Forge';
import Splash from './components/Splash';
import SignIn from './components/SignIn';
import Reader from './components/Reader';
import AnimePlayer from './components/AnimePlayer';
import SocialHub from './components/SocialHub';
import StyleLab from './components/StyleLab';
import FusionLab from './components/FusionLab';
import WorldBible from './components/WorldBible';
import ManifestCertificate from './components/ManifestCertificate';
import MultiversalVault from './components/MultiversalVault';
import Watch from './components/Watch';
import HistoryHub from './components/HistoryHub';
import TrendingHub from './components/TrendingHub';
import { Play, Plus, Info, ChevronRight, Star, TrendingUp, Trophy, Globe, Sparkles, Brain, ExternalLink, Zap, Trash2, Sword, Shield, Award, Volume2, VolumeX, Dna, BookOpen, Download, Layers } from 'lucide-react';
import { MangaProject, ViewMode, MangaPanel, User } from './types';
import { getNeuralRecommendations, getTrendingMangaNews } from './services/gemini';

const SOUNDTRACKS = {
  'Cyber-Noir': 'https://assets.mixkit.co/music/preview/mixkit-lo-fi-night-walk-loop-787.mp3',
  'Shonen-Spirit': 'https://assets.mixkit.co/music/preview/mixkit-hip-hop-02-738.mp3',
  'Ethereal-Dream': 'https://assets.mixkit.co/music/preview/mixkit-dreamy-lo-fi-648.mp3'
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [userXP, setUserXP] = useState(1250);
  const [projects, setProjects] = useState<MangaProject[]>([]);
  const [activeProject, setActiveProject] = useState<MangaProject | null>(null);
  const [neuralPicks, setNeuralPicks] = useState<string[]>([]);
  const [trendingNews, setTrendingNews] = useState<{ title: string, url: string }[]>([]);
  const [remixProject, setRemixProject] = useState<MangaProject | null>(null);
  const [isBackendOnline, setIsBackendOnline] = useState(false);
  const [showAnimePlayer, setShowAnimePlayer] = useState(false);
  const [showSocialHub, setShowSocialHub] = useState(false);
  const [showStyleLab, setShowStyleLab] = useState(false);
  const [showFusionLab, setShowFusionLab] = useState(false);
  const [showWorldBible, setShowWorldBible] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showMultiversalVault, setShowMultiversalVault] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [selectedProjectForPlayer, setSelectedProjectForPlayer] = useState<MangaProject | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [activeSoundtrack, setActiveSoundtrack] = useState(SOUNDTRACKS['Cyber-Noir']);
  const [moodColor, setMoodColor] = useState('#e50914');
  const [weatherMode, setWeatherMode] = useState<'clear' | 'rain' | 'snow' | 'glitch'>('clear');
  const [toasts, setToasts] = useState<{ id: string, message: string }[]>([]);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  const showToast = (message: string) => {
    const id = crypto.randomUUID();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 5000);
  };

  useEffect(() => {
    const savedProjects = localStorage.getItem('mangaix_projects');
    if (savedProjects) setProjects(JSON.parse(savedProjects));

    const savedXP = localStorage.getItem('mangaix_xp');
    if (savedXP) setUserXP(parseInt(savedXP));

    const savedUser = localStorage.getItem('mangaix_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      fetch(`/api/user/${parsedUser.id}`)
        .then(res => res.json())
        .then(data => {
          if (!data.error) {
            setUser(data);
            // userXP is now loaded from localStorage or set by handleSignIn
            fetch(`/api/projects/${data.id}`)
              .then(res => res.json())
              .then(projects => {
                setProjects(projects);
                if (projects.length > 0) {
                  const titles = projects.map((p: MangaProject) => p.title);
                  getNeuralRecommendations(titles).then(setNeuralPicks);
                }
              });
          }
        });
    }

    getTrendingMangaNews().then(setTrendingNews);

    fetch('/api/user/health-check')
      .then(() => setIsBackendOnline(true))
      .catch(() => setIsBackendOnline(false));

    // Divine Welcome
    setTimeout(() => {
      showToast("Neural Link Synchronized. Welcome Home, Architect.");
    }, 1000);
  }, []);

  useEffect(() => {
    localStorage.setItem('mangaix_xp', userXP.toString());
  }, [userXP]);

  useEffect(() => {
    if (projects.length > 0) {
      const lastProject = projects[projects.length - 1];
      const styleToColor: Record<string, string> = {
        'Cyberpunk': '#ff0055',
        'Ghibli': '#00ffaa',
        'Dark Seinen': '#5500ff',
        '90s Retro': '#ffaa00',
        'Webtoon Color': '#00aaff'
      };
      const newColor = styleToColor[lastProject.style] || '#e50914';
      setMoodColor(newColor);
      // Avoid toast spam on first load
      if (projects.length > (localStorage.getItem('mangaix_projects') ? JSON.parse(localStorage.getItem('mangaix_projects')!).length : 0)) {
        showToast(`Neural Palette Synced to ${lastProject.style}`);
      }
    }
  }, [projects]);

  const handleSignIn = async (signedUser: User) => {
    const freshUser = { ...signedUser, xp: signedUser.xp || 1250, characters: signedUser.characters || [], creationHistory: signedUser.creationHistory || [] };
    setUser(freshUser);
    localStorage.setItem('mangaix_user', JSON.stringify({ id: freshUser.id }));

    await fetch('/api/user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(freshUser)
    });
  };

  useEffect(() => {
    const viewToSoundtrack: Record<string, string> = {
      'home': SOUNDTRACKS['Cyber-Noir'],
      'studio': SOUNDTRACKS['Ethereal-Dream'],
      'forge': SOUNDTRACKS['Shonen-Spirit'],
      'discovery': SOUNDTRACKS['Cyber-Noir'],
      'dashboard': SOUNDTRACKS['Ethereal-Dream']
    };
    const track = viewToSoundtrack[currentView] || SOUNDTRACKS['Cyber-Noir'];
    if (track !== activeSoundtrack) {
      setActiveSoundtrack(track);
    }
  }, [currentView]);

  const handleUpdateUser = async (updatedUser: User) => {
    setUser(updatedUser);
    setUserXP(updatedUser.xp);

    await fetch('/api/user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedUser)
    });
  };

  const saveProject = async (project: MangaProject) => {
    if (!user) return;
    const updated = [project, ...projects.filter(p => p.id !== project.id)];
    setProjects(updated);

    await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project, userId: user.id })
    });

    const updatedUser = { ...user, xp: user.xp + 500 };
    handleUpdateUser(updatedUser);

    setIsPulsing(true);
    setTimeout(() => setIsPulsing(false), 2000);

    const colors: Record<string, string> = { 'Cyber': '#e50914', 'Shonen': '#3b82f6', 'Ethereal': '#a855f7', 'Experimental': '#22c55e' };
    const weathers: Record<string, 'clear' | 'rain' | 'snow' | 'glitch'> = { 'Cyber': 'glitch', 'Shonen': 'clear', 'Ethereal': 'snow', 'Experimental': 'rain' };

    const matchedCategory = Object.keys(colors).find(k => project.genre?.includes(k)) || 'Cyber';
    setMoodColor(colors[matchedCategory]);
    setWeatherMode(weathers[matchedCategory]);

    // Show Certificate on significant save
    if (project.panels.length >= 3) {
      setTimeout(() => setShowCertificate(true), 1500);
    }
  };

  const deleteProject = async (projectId: string) => {
    setProjects(projects.filter(p => p.id !== projectId));
    await fetch(`/api/projects/${projectId}`, { method: 'DELETE' });
  };

  const handleRemix = (project: MangaProject) => {
    setRemixProject(project);
    setActiveProject(null);
    setCurrentView('studio');
  };

  if (showSplash) return <Splash onComplete={() => setShowSplash(false)} />;
  if (!user) return <SignIn onSignIn={handleSignIn} />;

  const renderContent = () => {
    if (activeProject) {
      return (
        <Reader
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onRemix={() => handleRemix(activeProject)}
        />
      );
    }

    switch (currentView) {
      case 'studio':
        return (
          <CreatorStudio
            user={user}
            onUpdateUser={handleUpdateUser}
            onProjectSaved={saveProject}
            remixProject={remixProject}
            onClearRemix={() => setRemixProject(null)}
          />
        );
      case 'forge':
        return <Forge user={user} projects={projects} onUpdateUser={handleUpdateUser} onProjectSaved={saveProject} />;
      case 'discovery':
        return <DiscoveryHub />;
      case 'watch':
        return <Watch />;
      case 'history':
        return <HistoryHub projects={projects} onProjectClick={setActiveProject} />;
      case 'trending':
        return <TrendingHub onProjectClick={setActiveProject} />;
      case 'dashboard':
        return (
          <div className="pt-24 px-6 max-w-6xl mx-auto pb-20">
            <div className="bg-gradient-to-br from-zinc-900 to-black p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                <Brain className="w-32 h-32 text-red-500/10" />
              </div>

              <div className="flex items-center gap-8 mb-12 relative z-10">
                <img src={user.avatar} className="w-32 h-32 rounded-full border-4 border-white/20 bg-gradient-to-br from-red-600 to-purple-700 shadow-2xl" alt="Avatar" />
                <div>
                  <h1 className="text-4xl font-bold mb-2">{user.name}</h1>
                  <p className="text-gray-400">{user.email}</p>
                  <div className="flex gap-4 mt-4">
                    <span
                      onClick={() => setShowFusionLab(true)}
                      className="flex items-center gap-1 text-indigo-500 bg-indigo-500/10 px-3 py-1 rounded-full text-xs font-bold border border-indigo-500/20 cursor-pointer hover:bg-indigo-500/20 transition-all"
                    >
                      <Zap className="w-3 h-3" /> Fusion Lab
                    </span>
                    <span className="flex items-center gap-1 text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full text-xs font-bold border border-blue-500/20">
                      <Trophy className="w-3 h-3" /> {projects.length} Worlds Born
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
                <StatCard icon={<TrendingUp className="text-red-500" />} label="Total XP" value={userXP.toLocaleString()} />
                <StatCard icon={<Layers className="text-purple-500" onClick={() => setShowMultiversalVault(true)} />} label="Multiversal Sync" value="2,401 Assets" />
                <StatCard icon={<Play className="text-blue-500" onClick={() => { if (projects.length > 0) { setSelectedProjectForPlayer(projects[0]); setShowAnimePlayer(true); } }} />} label="Neural Play" value="Manifest Anime" />
                <StatCard icon={<Globe className="text-green-500" onClick={() => setShowSocialHub(true)} />} label="Guild Hub" value="Global Tier: #4" />
              </div>

              <div className="mt-12 space-y-6">
                <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em] flex items-center gap-3">
                  <Award className="w-4 h-4 text-yellow-500" /> Transcendent Achievements
                </h3>
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                  <Badge icon={<Shield className="text-purple-500" />} title="Neural Pioneer" />
                  <Badge icon={<Sword className="text-red-500" />} title="Master Architect" />
                  <Badge icon={<Zap className="text-yellow-500" />} title="VEOnary" />
                  <Badge icon={<Star className="text-cyan-500" />} title="Gemini Oracle" />
                </div>
              </div>

              <div className="mt-12 p-8 bg-white/5 border border-white/5 rounded-2xl relative z-10 backdrop-blur-sm">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-[0.4em] mb-4 flex items-center gap-2">
                  <Brain className="w-4 h-4 text-red-500" /> Neural Architecture Summary
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-2 h-2 rounded-full ${isBackendOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    Neural Bridge: {isBackendOnline ? 'SYNCED' : 'OFFLINE'}
                  </span>
                </div>
                <p className="text-lg text-gray-200 leading-relaxed italic">
                  "Your creative trajectory is shifting towards <span className="text-red-500 font-bold underline decoration-red-500/50">Neo-Noir Cyberpunk</span>. You've consistently used high-contrast lighting in 85% of your panels. The AI suggest exploring more 'Ethereal' moods to expand your stylistic range."
                </p>
              </div>

              <div className="mt-12">
                <button
                  onClick={() => {
                    if (projects.length > 0) {
                      setActiveProject(projects[0]);
                      setTimeout(() => setShowWorldBible(true), 500);
                    }
                  }}
                  className="w-full p-8 bg-green-600/10 border border-green-500/20 rounded-[3rem] flex items-center justify-between group hover:bg-green-600/20 transition-all"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-green-600 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                      <BookOpen className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-2xl font-netflix tracking-wider uppercase">Open Neural World Bible</h4>
                      <p className="text-[10px] text-green-500 font-black uppercase tracking-widest mt-1">Access Project Lore & Spatial Mapping</p>
                    </div>
                  </div>
                  <ChevronRight className="w-8 h-8 text-green-500 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>

              <div className="mt-12">
                <ContentRow title="Manifest History" items={user.creationHistory.map((item: any, index: number) => ({
                  id: `history-${index}`,
                  title: item.title,
                  image: item.imageUrl || `https://picsum.photos/seed/history-${index}/400/600`,
                  project: item // Assuming item contains enough info to be a project or can be mapped
                }))} onItemClick={(item) => {
                  // This assumes `item.project` is a full MangaProject or can be converted
                  setActiveProject(item.project);
                }} />
              </div>
            </div>
          </div>
        );
      case 'home':
      default:
        const userLevel = Math.floor(userXP / 1000) + 1;
        const levelTitle = userLevel >= 10 ? 'DIVINE ARCHITECT' : userLevel >= 5 ? 'MASTER SEEDER' : 'NEURAL INITIATE';

        return (
          <div className="animate-in fade-in duration-1000 view-transition">
            <div className="relative h-[90vh] w-full flex items-center px-12 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
              <img src="https://picsum.photos/seed/top-manga-1/1920/1080" alt="Featured" className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 hover:scale-100 transition-transform duration-[15s] ease-linear" />
              <div className="relative z-20 max-w-2xl space-y-6">
                <div className="flex items-center gap-3">
                  <span className="bg-red-600 text-[11px] font-black tracking-tighter px-2 py-0.5 rounded-sm">MANGAix PREMIER</span>
                  <span className="text-gray-300 text-xs font-bold tracking-[0.3em] uppercase">Season 2025 • {levelTitle}</span>
                </div>
                <h1 className="text-8xl font-netflix leading-none tracking-tight chromatic-text">NEURAL<br />RECKONING</h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-lg font-light">Welcome back, {user?.name || 'Architect'}. Your vision is ready for manifest.</p>
                <div className="flex items-center gap-6 pt-6">
                  <button onClick={() => setCurrentView('studio')} className="bg-white text-black px-10 py-4 rounded-md flex items-center gap-3 font-bold hover:bg-red-600 hover:text-white transition-all transform hover:scale-105 shadow-xl"><Plus className="w-6 h-6" /> Start Mastering</button>
                  <button onClick={() => setCurrentView('discovery')} className="bg-gray-500/20 text-white px-10 py-4 rounded-md flex items-center gap-3 font-bold hover:bg-gray-500/40 transition-all backdrop-blur-xl border border-white/10"><Info className="w-6 h-6" /> Deep Dive</button>
                </div>
              </div>
            </div>
            <div className="px-12 -mt-20 relative z-30 pb-32 space-y-20">
              <ContentRow title="My Neural Vault" items={projects.map(p => ({ id: p.id, title: p.title, image: p.panels[0]?.imageUrl || "", project: p }))} onItemClick={(item) => setActiveProject(item.project)} onDeleteItem={(item) => deleteProject(item.id)} />
              <div className="bg-gradient-to-r from-red-600/20 to-transparent p-8 rounded-3xl border border-red-500/20 backdrop-blur-md">
                <h3 className="text-sm font-bold text-red-500 uppercase tracking-widest mb-6 flex items-center gap-2"><Globe className="w-4 h-4 animate-spin-slow" /> Neural Real-Time Grounding</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {trendingNews.length > 0 ? trendingNews.map((news, i) => (
                    <a key={i} href={news.url} target="_blank" rel="noopener noreferrer" className="group bg-black/40 p-5 rounded-2xl border border-white/5 hover:border-red-500/50 transition-all">
                      <span className="text-sm font-bold line-clamp-2 mb-2 group-hover:text-red-500">{news.title}</span>
                      <span className="text-[10px] text-gray-500 flex items-center gap-1">Trending on Google <ExternalLink className="w-2 h-2" /></span>
                    </a>
                  )) : [1, 2, 3, 4].map(i => <div key={i} className="h-20 bg-white/5 animate-pulse rounded-2xl" />)}
                </div>
              </div>
              <ContentRow title="Neural Picks" icon={<Sparkles className="w-5 h-5 text-yellow-500 inline mr-2" />} items={neuralPicks.map((title, i) => ({ id: `rec-${i}`, title: title, image: `https://picsum.photos/seed/rec-v3-${title}/400/600` }))} />
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen bg-black text-white selection:bg-red-500 selection:text-white crt-effect ${isPulsing ? 'neural-pulse' : ''}`}>
      <Navbar currentView={currentView} onNavigate={setCurrentView} userXP={userXP} onShowStyleLab={() => setShowStyleLab(true)} moodColor={moodColor} />
      <WeatherParticles mode={weatherMode} color={moodColor} />
      <main className="crt-tube relative z-10" style={{ '--mood-glow': moodColor } as any}>{renderContent()}</main>

      {showAnimePlayer && selectedProjectForPlayer && (
        <AnimePlayer project={selectedProjectForPlayer} onClose={() => setShowAnimePlayer(false)} />
      )}

      {showSocialHub && user && (
        <SocialHub user={user} onClose={() => setShowSocialHub(false)} onXPChange={(newXp) => handleUpdateUser({ ...user, xp: newXp })} />
      )}

      {showStyleLab && (
        <StyleLab
          onClose={() => setShowStyleLab(false)}
          onDnaExtracted={(dna) => {
            setRemixProject({ id: 'dna-' + Date.now(), title: 'DNA Manifest', script: dna, panels: [], genre: 'Experimental', mood: 'Abstract', style: 'DNA Extracted' });
            setCurrentView('studio');
            setShowStyleLab(false);
          }}
          onSaveDna={(name, dna) => {
            handleUpdateUser({
              ...user,
              dnaVault: [...user.dnaVault, { id: crypto.randomUUID(), name, dna }]
            });
          }}
        />
      )}

      {showFusionLab && (
        <FusionLab onClose={() => setShowFusionLab(false)} onFusionManifested={(dna) => {
          setRemixProject({ id: 'fusion-' + Date.now(), userId: user!.id, title: 'Omega Manifest', script: dna, panels: [], genre: 'Experimental', mood: 'Legendary', style: 'Fusion DNA', neuralMetrics: { fidelity: 1.5, cohesion: 1.2 } });
          setCurrentView('studio');
          setShowFusionLab(false);
        }} />
      )}

      {showWorldBible && activeProject && (
        <WorldBible project={activeProject} onClose={() => setShowWorldBible(false)} />
      )}

      {showCertificate && activeProject && (
        <ManifestCertificate project={activeProject} onClose={() => setShowCertificate(false)} />
      )}

      {showMultiversalVault && (
        <MultiversalVault
          projects={projects}
          onClose={() => setShowMultiversalVault(false)}
          onAssetImported={(panel) => {
            setShowMultiversalVault(false);
            // Handle import logic
          }}
        />
      )}

      <audio ref={audioRef} src={activeSoundtrack} loop />
      <button onClick={() => { setIsMuted(!isMuted); if (isMuted) audioRef.current?.play(); else audioRef.current?.pause(); }} className="fixed bottom-8 left-8 z-[500] p-4 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 backdrop-blur-xl transition-all group">
        {isMuted ? <VolumeX className="w-5 h-5 text-gray-500 group-hover:text-red-500" /> : <Volume2 className="w-5 h-5 text-red-500 animate-pulse" />}
      </button>

      <div className="fixed top-24 right-8 z-[1000] flex flex-col gap-4 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className="bg-black/80 backdrop-blur-3xl border border-white/10 px-8 py-4 rounded-2xl shadow-2xl animate-in slide-in-from-right duration-500 pointer-events-auto">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">{toast.message}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.02] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      </div>
    </div>
  );
};

const Badge: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
  <div className="flex-shrink-0 bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-3 hover:bg-white/10 transition-all cursor-default">
    {icon}
    <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{title}</span>
  </div>
);

const ContentRow: React.FC<{ title: string; items: any[]; icon?: React.ReactNode; onItemClick?: (item: any) => void; onDeleteItem?: (item: any) => void }> = ({ title, items, icon, onItemClick, onDeleteItem }) => (
  <div className="space-y-6">
    <h3 className="text-2xl font-bold text-gray-100 ml-1 flex items-center group cursor-default">
      {icon} {title}
      <ChevronRight className="w-5 h-5 ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-red-500" />
    </h3>
    <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide no-scrollbar px-1">
      {items.length === 0 ? (
        <div className="w-full h-40 flex items-center justify-center border border-white/5 rounded-2xl text-gray-600 italic">Neural engine mapping your next masterpiece...</div>
      ) : (
        items.map((item) => (
          <div key={item.id} onClick={() => onItemClick?.(item)} className="flex-shrink-0 w-64 group cursor-pointer relative">
            <div className="relative aspect-[2/3] rounded-2xl overflow-hidden mb-3 border border-white/5 shadow-2xl">
              <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              {onDeleteItem && (
                <button onClick={(e) => { e.stopPropagation(); onDeleteItem(item); }} className="absolute top-4 right-4 p-3 bg-black/60 backdrop-blur-md rounded-xl text-white opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <h4 className="text-sm font-bold text-gray-200 truncate group-hover:text-red-500 transition-colors uppercase tracking-widest">{item.title}</h4>
          </div>
        ))
      )}
    </div>
  </div>
);

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="bg-white/5 border border-white/5 p-6 rounded-3xl flex items-center gap-6 hover:bg-white/10 transition-all cursor-default">
    <div className="p-4 bg-black/40 rounded-2xl">
      {icon}
    </div>
    <div>
      <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mb-1">{label}</p>
      <p className="text-3xl font-netflix text-white tracking-wider chromatic-text">{value}</p>
    </div>
  </div>
);

const WeatherParticles = ({ mode, color }: { mode: string, color: string }) => {
  if (mode === 'clear') return null;
  return (
    <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden opacity-30">
      {mode === 'rain' && Array.from({ length: 50 }).map((_, i) => (
        <div key={i} className="absolute w-[1px] h-20 bg-white/20 animate-fall" style={{ left: `${Math.random() * 100}%`, animationDuration: `${0.5 + Math.random()}s`, animationDelay: `${Math.random()}s` }} />
      ))}
      {mode === 'glitch' && Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="absolute h-[1px] bg-red-600/40 animate-glitch-line" style={{ top: `${Math.random() * 100}%`, width: `${20 + Math.random() * 30}%`, left: `${Math.random() * 50}%`, animationDelay: `${Math.random() * 2}s` }} />
      ))}
      <style>{`
        @keyframes fall { from { transform: translateY(-100px); } to { transform: translateY(100vh); } }
        @keyframes glitch-line { 0%, 100% { transform: translateX(-100%); opacity: 0; } 50% { opacity: 1; } 51% { transform: translateX(200%); } }
        .animate-fall { animation: fall linear infinite; }
        .animate-glitch-line { animation: glitch-line linear infinite; }
      `}</style>
    </div>
  );
};

export default App;
