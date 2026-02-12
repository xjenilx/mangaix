
import React from 'react';
import { TrendingUp, Flame, Star, Trophy, ArrowUpRight, MessageSquare } from 'lucide-react';
import { MangaProject } from '../types';

interface TrendingHubProps {
    onProjectClick: (project: MangaProject) => void;
}

const TRENDING_PROJECTS = [
    { id: 't1', title: 'Cyber Ritual 2077', author: 'NexusArchitect', views: '24.5k', likes: '1.2k', image: 'https://picsum.photos/seed/trend1/800/1200', genre: 'Cyberpunk' },
    { id: 't2', title: 'Whispers of Ghibli', author: 'ZenMaker', views: '18.2k', likes: '950', image: 'https://picsum.photos/seed/trend2/800/1200', genre: 'Fantasy' },
    { id: 't3', title: 'Soul Blade Zero', author: 'KatanaAI', views: '15.9k', likes: '840', image: 'https://picsum.photos/seed/trend3/800/1200', genre: 'Shonen' },
    { id: 't4', title: 'Neon Desolation', author: 'GlitchKing', views: '12.4k', likes: '620', image: 'https://picsum.photos/seed/trend4/800/1200', genre: 'Dystopian' },
    { id: 't5', title: 'Ethereal Echoes', author: 'Oracle_01', views: '10.1k', likes: '510', image: 'https://picsum.photos/seed/trend5/800/1200', genre: 'Psychological' },
];

const TrendingHub: React.FC<TrendingHubProps> = ({ onProjectClick }) => {
    return (
        <div className="pt-32 px-10 max-w-[1800px] mx-auto pb-40 animate-in fade-in duration-1000">
            <div className="flex items-center justify-between mb-16">
                <div>
                    <h2 className="text-6xl font-netflix tracking-tighter uppercase mb-2">Global Trending</h2>
                    <p className="text-xs text-gray-500 font-black uppercase tracking-[0.8em]">Manifestations from the Top 1% of the World Array</p>
                </div>
                <div className="flex gap-4">
                    <div className="p-4 bg-orange-600/10 border border-orange-500/20 rounded-2xl flex items-center gap-3">
                        <Flame className="w-6 h-6 text-orange-500 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Heat Level: Divine</span>
                    </div>
                </div>
            </div>

            {/* Featured Trending */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">
                <div className="lg:col-span-8 group relative h-[600px] rounded-[4rem] overflow-hidden border border-white/10 hover:border-red-500/50 transition-all shadow-2xl cursor-pointer">
                    <img src={TRENDING_PROJECTS[0].image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[15s]" alt="Featured" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <div className="absolute inset-0 p-16 flex flex-col justify-end">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="bg-red-600 px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest text-white">Featured Manifest</span>
                            <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Global Rank #1</span>
                        </div>
                        <h3 className="text-7xl font-netflix uppercase mb-4 tracking-tighter">{TRENDING_PROJECTS[0].title}</h3>
                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-2 text-gray-400 font-bold uppercase tracking-widest text-xs">
                                <Trophy className="w-4 h-4 text-yellow-500" /> {TRENDING_PROJECTS[0].author}
                            </div>
                            <div className="flex items-center gap-2 text-gray-400 font-bold uppercase tracking-widest text-xs">
                                <Flame className="w-4 h-4 text-red-500" /> {TRENDING_PROJECTS[0].views} Views
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-10 right-10 p-6 bg-white/10 backdrop-blur-3xl rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-all">
                        <ArrowUpRight className="w-10 h-10" />
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-10">
                    <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em] mb-6">Trending Fragments</h4>
                    {TRENDING_PROJECTS.slice(1).map((p, idx) => (
                        <div key={p.id} className="flex gap-6 group cursor-pointer p-4 rounded-3xl hover:bg-white/5 transition-all">
                            <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border border-white/5">
                                <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt={p.title} />
                            </div>
                            <div className="flex flex-col justify-center">
                                <span className="text-[8px] font-black text-red-500 uppercase tracking-widest mb-1">Rank #{idx + 2}</span>
                                <h5 className="text-xl font-bold uppercase tracking-wide group-hover:text-red-500 transition-colors">{p.title}</h5>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">{p.views} Manifests</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Categories / Genre Trending */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {['Cyberpunk', 'Seinen', 'Ghibli', 'Webtoon', 'Dark', 'Sci-Fi'].map(genre => (
                    <div key={genre} className="p-8 bg-zinc-900/50 border border-white/5 rounded-3xl text-center hover:border-red-500/50 hover:bg-black transition-all cursor-pointer group">
                        <MessageSquare className="w-8 h-8 text-gray-700 mx-auto mb-4 group-hover:text-red-500 group-hover:scale-110 transition-all" />
                        <span className="text-xs font-black uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">{genre}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TrendingHub;
