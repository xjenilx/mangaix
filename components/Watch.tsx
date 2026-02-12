
import React, { useState } from 'react';
import { Monitor, BookOpen, ExternalLink, Zap, Flame, Clock, Heart, Skull, Globe } from 'lucide-react';

interface WatchCategory {
    id: string;
    name: string;
    icon: React.ReactNode;
    animeUrl: string;
    mangaUrl: string;
}

const CATEGORIES: WatchCategory[] = [
    { id: 'all', name: 'All', icon: <Globe className="w-4 h-4" />, animeUrl: 'https://toonstream.dad/category/anime/', mangaUrl: 'https://mangaplaza.com/' },
    { id: 'new', name: 'New', icon: <Clock className="w-4 h-4" />, animeUrl: 'https://toonstream.dad/home/?s=new', mangaUrl: 'https://mangaplaza.com/new/' },
    { id: 'deals', name: 'Deals', icon: <Zap className="w-4 h-4" />, animeUrl: 'https://toonstream.dad/category/drama/', mangaUrl: 'https://mangaplaza.com/' },
    { id: 'action', name: 'Action', icon: <Flame className="w-4 h-4" />, animeUrl: 'https://toonstream.dad/category/action/', mangaUrl: 'https://mangaplaza.com/genre/1/' },
    { id: 'horror', name: 'Horror', icon: <Skull className="w-4 h-4" />, animeUrl: 'https://toonstream.dad/category/horror/', mangaUrl: 'https://mangaplaza.com/genre/5/' },
    { id: 'romance', name: 'Romance', icon: <Heart className="w-4 h-4" />, animeUrl: 'https://toonstream.dad/category/romance/', mangaUrl: 'https://mangaplaza.com/genre/3/' },
];

const Watch: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);

    return (
        <div className="pt-32 px-10 max-w-[1800px] mx-auto pb-40 animate-in fade-in duration-1000">
            {/* Header */}
            <div className="mb-16">
                <h2 className="text-6xl font-netflix tracking-tighter uppercase mb-2">Watch Hub</h2>
                <p className="text-xs text-gray-500 font-black uppercase tracking-[0.8em]">External Neural Feeds & Manifestations</p>
            </div>

            {/* Category Filter */}
            <div className="flex gap-4 mb-16 overflow-x-auto no-scrollbar pb-4">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat)}
                        className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all border ${selectedCategory.id === cat.id
                                ? 'bg-red-600 border-red-500 text-white shadow-[0_0_30px_rgba(229,9,20,0.3)]'
                                : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                            }`}
                    >
                        {cat.icon}
                        {cat.name}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Anime Section */}
                <section className="space-y-8">
                    <div className="flex items-center gap-6 p-8 bg-gradient-to-br from-red-600/10 to-transparent rounded-[3rem] border border-red-500/20">
                        <div className="w-16 h-16 rounded-2xl bg-red-600 flex items-center justify-center shadow-2xl">
                            <Monitor className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-netflix tracking-widest uppercase">Neural Anime</h3>
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">ToonStream Collective Feed</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <a
                            href={selectedCategory.animeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative h-80 rounded-[3rem] overflow-hidden border border-white/5 hover:border-red-500/50 transition-all cursor-pointer shadow-2xl"
                        >
                            <img src={`https://picsum.photos/seed/anime-${selectedCategory.id}/1200/800`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[10s]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                            <div className="absolute inset-0 p-12 flex flex-col justify-end">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-red-500">Live Manifestation</span>
                                </div>
                                <h4 className="text-4xl font-bold mb-6 group-hover:text-red-500 transition-colors uppercase tracking-widest">Explore {selectedCategory.name} Anime</h4>
                                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors">
                                    Open ToonStream <ExternalLink className="w-4 h-4" />
                                </div>
                            </div>
                        </a>
                    </div>
                </section>

                {/* Manga Section */}
                <section className="space-y-8">
                    <div className="flex items-center gap-6 p-8 bg-gradient-to-br from-purple-600/10 to-transparent rounded-[3rem] border border-purple-500/20">
                        <div className="w-16 h-16 rounded-2xl bg-purple-600 flex items-center justify-center shadow-2xl">
                            <BookOpen className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-netflix tracking-widest uppercase">Manifest Manga</h3>
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">MangaPlaza Dimension</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <a
                            href={selectedCategory.mangaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative h-80 rounded-[3rem] overflow-hidden border border-white/5 hover:border-purple-500/50 transition-all cursor-pointer shadow-2xl"
                        >
                            <img src={`https://picsum.photos/seed/manga-${selectedCategory.id}/1200/800`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[10s]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                            <div className="absolute inset-0 p-12 flex flex-col justify-end">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-purple-500">Live Link</span>
                                </div>
                                <h4 className="text-4xl font-bold mb-6 group-hover:text-purple-500 transition-colors uppercase tracking-widest">Explore {selectedCategory.name} Manga</h4>
                                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors">
                                    Open MangaPlaza <ExternalLink className="w-4 h-4" />
                                </div>
                            </div>
                        </a>
                    </div>
                </section>
            </div>

            {/* Tertiary Info */}
            <div className="mt-24 p-12 bg-white/2 border border-white/5 rounded-[3.5rem] flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="flex items-center gap-8">
                    <Zap className="w-12 h-12 text-red-600 animate-pulse" />
                    <div>
                        <p className="text-xl font-bold uppercase tracking-widest">Neural Direct Link</p>
                        <p className="text-sm text-gray-500 mt-2 font-serif italic italic max-w-xl">
                            You are viewing redirected manifestations from external dimensions. Neural integrity is guaranteed through the MANGAix Aeternus Protocol.
                        </p>
                    </div>
                </div>
                <button className="bg-white text-black px-12 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-2xl">
                    Platform Guidelines
                </button>
            </div>
        </div>
    );
};

export default Watch;
