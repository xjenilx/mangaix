
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Forge from './components/Forge';
import DiscoveryHub from './components/DiscoveryHub';
import Splash from './components/Splash';
import SignIn from './components/SignIn';
import Reader from './components/Reader';
import { Play, Plus, ChevronRight, Star, TrendingUp, Globe, Sparkles, Brain, Zap, Users, ShieldCheck, Repeat, ExternalLink, Trophy } from 'lucide-react';
import { MangaProject, ViewMode, User } from './types';
import { getNeuralRecommendations, getTrendingMangaNews } from './services/gemini';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [projects, setProjects] = useState<MangaProject[]>([]);
  const [activeProject, setActiveProject] = useState<MangaProject | null>(null);
  const [neuralPicks, setNeuralPicks] = useState<string[]>([]);
  const [trendingNews, setTrendingNews] = useState<{title: string, url: string, summary: string}[]>([]);
  
  useEffect(() => {
    const savedUser = localStorage.getItem('mangaix_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      if (!parsedUser.characters) parsedUser.characters = [];
      if (!parsedUser.creationHistory) parsedUser.creationHistory = [];
      setUser(parsedUser);
    }

    const saved = localStorage.getItem('mangaix_projects');
    if (saved) {
      const parsed = JSON.parse(saved);
      setProjects(parsed);
    }
  }, []);

  // Fetch AI content whenever user history or projects change
  useEffect(() => {
    if (user) {
      const fetchAIContent = async () => {
        const [recs, news] = await Promise.all([
          getNeuralRecommendations(user),
          getTrendingMangaNews()
        ]);
        setNeuralPicks(recs);
        setTrendingNews(news);
      };
      fetchAIContent();
    }
  }, [user?.creationHistory.length, projects.length]);

  const handleSignIn = (signedUser: User) => {
    const fullUser = { ...signedUser, xp: 1250, characters: [], proActive: true, creationHistory: [] };
    setUser(fullUser);
    localStorage.setItem('mangaix_user', JSON.stringify(fullUser));
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('mangaix_user', JSON.stringify(updatedUser));
  };

  const saveProject = (project: MangaProject) => {
    const updated = [project, ...projects];
    setProjects(updated);
    localStorage.setItem('mangaix_projects', JSON.stringify(updated));
    if (user) handleUpdateUser({ ...user, xp: user.xp + 500 });
    setCurrentView('home');
  };

  const handleRemix = (project: MangaProject) => {
    setActiveProject(null);
    setCurrentView('forge');
  };

  if (showSplash) return <Splash onComplete={() => setShowSplash(false)} />;
  if (!user) return <SignIn onSignIn={handleSignIn} />;

  const renderContent = () => {
    if (activeProject) {
      return <Reader project={activeProject} onClose={() => setActiveProject(null)} onRemix={() => handleRemix(activeProject)} />;
    }

    switch (currentView) {
      case 'forge':
        return <Forge user={user} onUpdateUser={handleUpdateUser} onProjectSaved={saveProject} />;
      case 'discovery':
        return <DiscoveryHub />;
      case 'dashboard':
        return (
          <div className="pt-32 px-6 max-w-7xl mx-auto pb-40 space-y-16">
            <div className="bg-gradient-to-br from-[#1a1a1a] to-black p-16 rounded-[4rem] border border-white/10 relative overflow-hidden group shadow-2xl">
              <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-red-600/10 blur-[120px] group-hover:bg-red-600/20 transition-all duration-1000" />
              
              <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 bg-red-600 blur-[40px] opacity-20 animate-pulse" />
                  <img src={user.avatar} className="w-56 h-56 rounded-full border-8 border-white/5 bg-zinc-900 shadow-2xl relative z-10" alt="Avatar" />
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white text-black px-10 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] shadow-2xl">Master Tier</div>
                </div>

                <div className="flex-1 text-center lg:text-left">
                  <h1 className="text-7xl font-netflix mb-6 leading-none tracking-tight">{user.name}</h1>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-5">
                    <Badge icon={<Star />} label="Neural Architect" color="red" />
                    <Badge icon={<ShieldCheck />} label="Pro Unlimited" color="blue" />
                    <Badge icon={<Users />} label={`${user.characters.length} Souls Found`} color="yellow" />
                    <Badge icon={<Trophy />} label={`${projects.length} Chapters`} color="green" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 min-w-[300px]">
                  <Stat label="Manifestation XP" value={user.xp.toLocaleString()} />
                  <Stat label="Neural Rank" value="S-Class" />
                </div>
              </div>
              
              <div className="mt-20 p-10 bg-white/5 border border-white/5 rounded-[3rem] relative z-10 backdrop-blur-3xl">
                <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.6em] mb-6 flex items-center gap-3">
                  <Brain className="w-5 h-5 text-red-600" /> Neural Architecture Recap
                </h3>
                <p className="text-2xl text-gray-200 font-light leading-relaxed italic">
                  "Your current trajectory is heavily favoring <span className="text-white font-bold underline decoration-red-600 decoration-4 underline-offset-8">Dark Cyberpunk</span> aesthetics. You've manifest over 15 consistent character instances. We recommend exploring 'Solar-Punk' to balance your stylistic portfolio."
                </p>
              </div>
            </div>

            {/* Character DNA Vault */}
            <div className="space-y-10">
              <h3 className="text-3xl font-netflix uppercase tracking-widest flex items-center gap-4">
                <Users className="w-8 h-8 text-red-600" /> Soul Bound Actors
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
                {user.characters.map(char => (
                  <div key={char.id} className="bg-zinc-900/40 border border-white/5 p-6 rounded-[2.5rem] text-center hover:border-red-500 transition-all cursor-pointer group shadow-xl">
                    <img src={char.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${char.name}`} className="w-24 h-24 mx-auto rounded-full mb-6 border-4 border-white/5 group-hover:scale-110 transition-transform" alt={char.name} />
                    <p className="text-sm font-black uppercase tracking-widest truncate mb-1">{char.name}</p>
                    <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tighter">{char.visualTraits.archetype}</p>
                  </div>
                ))}
                <button 
                  onClick={() => setCurrentView('forge')}
                  className="bg-white/5 border-2 border-dashed border-white/10 p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-gray-600 hover:border-red-500 hover:text-red-500 transition-all group"
                >
                  <Plus className="w-10 h-10 mb-3 group-hover:scale-110 transition-transform" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Manifest New Soul</p>
                </button>
              </div>
            </div>
          </div>
        );
      case 'home':
      default:
        return (
          <div className="animate-in fade-in duration-1000">
            {/* Mega Hero */}
            <div className="relative h-[95vh] w-full flex items-center px-16 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent z-10" />
              <img src="https://picsum.photos/seed/cyber1/1920/1080" className="absolute inset-0 w-full h-full object-cover opacity-60 scale-110 animate-[slow-zoom_40s_linear_infinite]" alt="Hero" />
              
              <div className="relative z-20 max-w-5xl space-y-10">
                <div className="flex items-center gap-5">
                  <span className="bg-red-600 text-[14px] font-black tracking-tighter px-4 py-1.5 rounded shadow-[0_0_20px_rgba(229,9,20,0.5)]">ARCHITECT v3.0</span>
                  <div className="h-px w-24 bg-white/30" />
                  <span className="text-gray-300 text-sm font-bold tracking-[0.5em] uppercase">Soul Consistency Enabled</span>
                </div>
                <h1 className="text-[11rem] font-netflix leading-[0.8] tracking-tighter">MANIFEST<br/>YOUR WORLD</h1>
                <p className="text-3xl text-gray-300 leading-relaxed max-w-4xl font-light">
                  Direct your manga in real-time with an AI Architect. Craft persistent characters with <span className="text-white font-bold italic">Character DNA</span> and animate every frame with VEO.
                </p>
                <div className="flex items-center gap-10 pt-10">
                  <button onClick={() => setCurrentView('forge')} className="bg-white text-black px-16 py-6 rounded-2xl flex items-center gap-4 font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all transform hover:scale-110 shadow-2xl">
                    <Zap className="w-8 h-8 fill-current" /> Enter The Forge
                  </button>
                  <button onClick={() => setCurrentView('discovery')} className="bg-white/5 backdrop-blur-3xl text-white px-16 py-6 rounded-2xl flex items-center gap-4 font-black uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">
                    <Globe className="w-8 h-8" /> Neural Network
                  </button>
                </div>
              </div>
            </div>

            {/* AI Recommendation Layers */}
            <div className="px-16 -mt-48 relative z-30 pb-40 space-y-32">
              <ContentRow title="My Neural Vault" items={projects.map(p => ({
                id: p.id, title: p.title, image: p.panels[0]?.imageUrl || "", project: p
              }))} onItemClick={setActiveProject} />
              
              <ContentRow title="Neural Picks for You" icon={<Sparkles className="w-8 h-8 text-yellow-500" />} items={neuralPicks.map((t, i) => ({
                id: i, title: t, image: `https://picsum.photos/seed/rec${i}${t}/600/900`
              }))} />
              
              {/* Real-time Trending News Grounded via Search */}
              <div className="bg-gradient-to-br from-[#0d0d0d] via-zinc-900 to-black p-20 rounded-[4rem] border border-white/10 backdrop-blur-3xl relative overflow-hidden group">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-transparent" />
                 <h3 className="text-2xl font-black text-red-500 uppercase tracking-[0.6em] mb-12 flex items-center gap-4">
                   <Globe className="w-8 h-8 animate-spin-slow" /> Real-Time Industry Grounding
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                   {trendingNews.length > 0 ? trendingNews.map((news, i) => (
                     <a key={i} href={news.url} target="_blank" rel="noopener noreferrer" className="group/news bg-white/5 p-10 rounded-[3rem] border border-white/5 hover:border-red-500/50 transition-all hover:-translate-y-2 flex flex-col h-full">
                       <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-4">Neural Feed #{i+1}</p>
                       <p className="text-xl font-bold line-clamp-2 mb-4 group-hover/news:text-red-500 transition-colors leading-tight">{news.title}</p>
                       <p className="text-xs text-gray-500 leading-relaxed mb-8 flex-1">{news.summary}</p>
                       <div className="flex items-center justify-between mt-auto">
                         <span className="text-[10px] font-black text-red-600 tracking-tighter">READ FULL REPORT</span>
                         <ExternalLink className="w-4 h-4 text-gray-600 group-hover/news:text-white transition-colors" />
                       </div>
                     </a>
                   )) : [1,2,3,4].map(i => <div key={i} className="h-64 bg-white/5 animate-pulse rounded-[3rem]" />)}
                 </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-500 overflow-x-hidden">
      <Navbar currentView={currentView} onNavigate={setCurrentView} userXP={user?.xp || 0} />
      <main>{renderContent()}</main>
      
      {/* 10x Visual Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.05] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,5px_100%]" />
      </div>

      <style>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.4); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .font-netflix { font-family: 'Bebas Neue', cursive; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

const Badge = ({ icon, label, color }: any) => (
  <div className={`flex items-center gap-3 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 bg-white/5 shadow-xl`}>
    <span className={`text-${color}-500`}>{icon}</span> {label}
  </div>
);

const Stat = ({ label, value }: any) => (
  <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 text-center min-w-[140px] shadow-2xl backdrop-blur-md">
    <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mb-2">{label}</p>
    <p className="text-4xl font-netflix text-white tracking-widest">{value}</p>
  </div>
);

const ContentRow = ({ title, items, icon, onItemClick }: any) => (
  <div className="space-y-12">
    <div className="flex items-center justify-between px-2">
      <h3 className="text-6xl font-netflix text-gray-100 flex items-center group cursor-default tracking-tight">
        {icon} {title} 
        <ChevronRight className="w-12 h-12 ml-6 opacity-0 group-hover:opacity-100 transition-all text-red-600 translate-x-[-20px] group-hover:translate-x-0" />
      </h3>
      <button className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-600 hover:text-white transition-colors">Neural Deep Dive</button>
    </div>
    <div className="flex gap-12 overflow-x-auto pb-16 no-scrollbar px-2">
      {items.length === 0 ? (
        <div className="w-full h-80 flex flex-col items-center justify-center border-4 border-dashed border-white/5 rounded-[4rem] text-gray-800">
          <Brain className="w-20 h-20 mb-6 opacity-10" />
          <p className="text-sm font-black uppercase tracking-[1em] opacity-20">Initialize Neural Forge</p>
        </div>
      ) : (
        items.map((item: any) => (
          <div 
            key={item.id} 
            onClick={() => onItemClick?.(item.project || item)}
            className="min-w-[420px] h-[580px] bg-zinc-900 rounded-[3.5rem] overflow-hidden hover:scale-[1.05] hover:z-50 transition-all duration-700 cursor-pointer relative group shadow-[0_40px_100px_rgba(0,0,0,0.6)] border border-white/5"
          >
            <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-[3000ms]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-12 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/40">
               <div className="w-28 h-28 rounded-full border-4 border-red-600 flex items-center justify-center mb-8 scale-50 group-hover:scale-100 transition-all duration-700 shadow-[0_0_50px_rgba(229,9,20,0.4)]">
                  <Play className="w-12 h-12 fill-white ml-2" />
               </div>
               <p className="text-[10px] font-black uppercase tracking-[0.8em] text-red-500">Accessing Soul Link</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-12">
              <p className="text-4xl font-bold truncate tracking-tighter mb-4">{item.title}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">Neural Original</span>
                </div>
                <Repeat className="w-5 h-5 text-gray-700 hover:text-red-500 transition-colors" />
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  </div>
);

export default App;
