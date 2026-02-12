
import React, { useState } from 'react';
import { Search, Compass, Zap, Flame, Clock, Sparkles, Loader2, Trophy, Users, Globe } from 'lucide-react';
import { getNeuralRecommendations } from '../services/gemini';

const DiscoveryHub: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [activePortal, setActivePortal] = useState<'aniwatch' | 'globalcomix'>('globalcomix');
  const [onlineCount] = useState(1240 + Math.floor(Math.random() * 50));

  const leaderboard = [
    { name: 'Xenon_Arch', fidelity: 99.4, xp: '42k', avatar: 'https://picsum.photos/seed/user1/100/100' },
    { name: 'Mecha_Queen', fidelity: 98.2, xp: '38k', avatar: 'https://picsum.photos/seed/user2/100/100' },
    { name: 'Pixel_Ronin', fidelity: 97.9, xp: '31k', avatar: 'https://picsum.photos/seed/user3/100/100' },
  ];

  const categories = [
    { name: "Cyber-Samurai", icon: <Zap className="w-4 h-4" />, count: "1.2k" },
    { name: "Gothic Horror", icon: <Flame className="w-4 h-4" />, count: "840" },
    { name: "Mecha War", icon: <Compass className="w-4 h-4" />, count: "2.1k" },
    { name: "Isekai Dreams", icon: <Clock className="w-4 h-4" />, count: "3.5k" },
  ];

  const handleSearch = async (query?: string) => {
    const term = query || searchQuery;
    if (!term) return;
    setIsSearching(true);
    const results = await getNeuralRecommendations([term]);
    setRecommendations(results);
    setIsSearching(false);
  };

  return (
    <div className="pt-32 px-10 max-w-[1800px] mx-auto space-y-24 pb-40">
      <section className="space-y-8 animate-in slide-in-from-bottom duration-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-red-600 flex items-center justify-center shadow-2xl shadow-red-900/40">
              <Globe className="w-8 h-8 text-white animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-4xl font-netflix tracking-widest uppercase">Global Neural Stream</h2>
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.6em] mt-1">Live manifestations across the collective</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold text-red-500 bg-red-500/10 px-6 py-2 rounded-full border border-red-500/20">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            1,284 ARCHITECTS SEEDING
          </div>
        </div>

        <div className="flex gap-8 overflow-x-auto no-scrollbar pb-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-80 group/stream relative">
              <div className="aspect-video rounded-3xl overflow-hidden border border-white/5 relative">
                <img src={`https://picsum.photos/seed/stream-${i}/500/300`} className="w-full h-full object-cover group-hover/stream:scale-110 transition-transform duration-[10s]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-red-500 mb-1">Manifest #{Math.floor(Math.random() * 9000) + 1000}</p>
                    <p className="text-xs font-bold truncate">Project Alpha-{i}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/20 overflow-hidden ring-2 ring-red-600/50">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="flex flex-col items-center text-center mb-16">
        <div className="flex items-center gap-3 mb-6 bg-red-600/10 px-4 py-2 rounded-full border border-red-500/20">
          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">{onlineCount.toLocaleString()} Neural Architects Manifesting</span>
        </div>
        <h2 className="text-5xl font-netflix mb-2 uppercase tracking-widest chromatic-text">{activePortal === 'aniwatch' ? 'AniWatch Portal' : 'GlobalComix Portal'}</h2>
        <div className="flex gap-4 mb-8 p-1 bg-white/5 rounded-2xl border border-white/5">
          {(['globalcomix', 'aniwatch'] as const).map(portal => (
            <button
              key={portal}
              onClick={() => setActivePortal(portal)}
              className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activePortal === portal ? 'bg-red-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
                }`}
            >
              {portal}
            </button>
          ))}
        </div>
        <div className="w-full max-w-2xl relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-red-500 transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder={activePortal === 'aniwatch' ? "Search Anime Manifestations..." : "Search Global Manga Vaults..."}
            className="w-full bg-zinc-900/50 border border-white/10 rounded-full py-5 pl-14 pr-6 text-lg focus:outline-none focus:border-red-500/50 focus:bg-zinc-900 transition-all shadow-2xl"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
            {isSearching ? <Loader2 className="w-5 h-5 animate-spin text-red-500" /> : <span className="bg-red-500/10 text-red-500 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter">Neural Semantic</span>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => handleSearch(cat.name)}
              className="bg-zinc-900/40 border border-white/5 p-6 rounded-3xl hover:bg-zinc-800/60 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-red-500/10 text-red-500 rounded-xl group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold truncate">{cat.name}</h3>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">{cat.count} creators</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8">
          <h3 className="text-xs font-black uppercase tracking-[0.4em] mb-6 flex items-center gap-2 text-gray-400">
            <Trophy className="w-4 h-4 text-yellow-500" /> Global Supremacy
          </h3>
          <div className="space-y-6">
            {leaderboard.map((user, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={user.avatar} className="w-10 h-10 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all" />
                    <span className="absolute -top-2 -left-2 w-5 h-5 bg-black border border-white/10 rounded-full flex items-center justify-center text-[10px] font-black italic">
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold group-hover:text-red-500 transition-colors">{user.name}</p>
                    <p className="text-[10px] text-gray-500 uppercase font-black">{user.xp} XP</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-netflix text-red-500 tracking-tighter">{user.fidelity}%</p>
                  <p className="text-[8px] text-gray-600 uppercase font-black">Fidelity</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => {
              if (localStorage.getItem('mangaix_claimed_daily')) return alert("Daily manifest already claimed. Return in 24h.");
              localStorage.setItem('mangaix_claimed_daily', 'true');
              window.dispatchEvent(new CustomEvent('mangaix_xp_gain', { detail: 100 }));
            }}
            className="w-full mt-8 py-4 bg-yellow-600/10 border border-yellow-500/20 rounded-2xl text-[10px] font-black uppercase tracking-widest text-yellow-500 hover:bg-yellow-600 hover:text-white transition-all"
          >
            Claim Daily Neural Reward (+100 XP)
          </button>
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          {recommendations.length > 0 ? 'Neural Matches' : 'Trending Universes'}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {(recommendations.length > 0 ? recommendations : [...Array(10)]).map((item, i) => (
            <div key={i} className="aspect-[3/4] rounded-xl overflow-hidden relative group cursor-pointer border border-white/5">
              <img src={`https://picsum.photos/seed/${typeof item === 'string' ? item : i + 50}/400/600`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4">
                <p className="text-sm font-bold">{typeof item === 'string' ? item : `Universe #${i + 101}`}</p>
                <p className="text-[10px] text-gray-400 uppercase">Shonen • Action</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiscoveryHub;
