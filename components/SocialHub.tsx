
import React, { useState } from 'react';
import { Users, ShoppingBag, Sword, Shield, Zap, Star, MessageSquare, Briefcase, Globe, Sparkles } from 'lucide-react';
import { User } from '../types';

interface SocialHubProps {
    user: User;
    onClose: () => void;
    onXPChange?: (newXp: number) => void;
}

const SocialHub: React.FC<SocialHubProps> = ({ user, onClose, onXPChange }) => {
    const [activeTab, setActiveTab] = useState<'guilds' | 'marketplace'>('guilds');

    const handlePurchase = (price: number) => {
        if (user.xp < price) {
            alert("Neural Credits Insufficient. Manifest more masterpieces.");
            return;
        }
        onXPChange?.(user.xp - price);
    };

    const guilds = [
        { name: 'Neural Drifters', members: 1250, rank: 1, emblem: '🌌' },
        { name: 'Kodansha AI', members: 840, rank: 2, emblem: '🛡️' },
        { name: 'Cyber Reapers', members: 2100, rank: 3, emblem: '⚔️' },
        { name: 'Ghibli Architects', members: 600, rank: 4, emblem: '🍃' },
    ];

    const assets = [
        { title: 'Cyberpunk Asset Pack', price: 500, type: 'Backgrounds', preview: 'https://picsum.photos/seed/asset1/300/200' },
        { title: 'Shonen Combat Poses', price: 300, type: 'Poses', preview: 'https://picsum.photos/seed/asset2/300/200' },
        { title: 'Master Cinematic Audio', price: 750, type: 'Audio', preview: 'https://picsum.photos/seed/asset3/300/200' },
        { title: '90s Grit Textures', price: 200, type: 'Effects', preview: 'https://picsum.photos/seed/asset4/300/200' },
    ];

    return (
        <div className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-8 animate-in fade-in duration-500">
            <div className="w-full max-w-6xl h-full flex flex-col bg-zinc-900/50 border border-white/10 rounded-[4rem] shadow-2xl overflow-hidden overflow-y-auto no-scrollbar">
                {/* Header */}
                <div className="p-12 flex items-center justify-between border-b border-white/5">
                    <div className="flex items-center gap-10">
                        <div className="flex flex-col">
                            <h2 className="text-5xl font-netflix text-white tracking-widest uppercase">World Hub</h2>
                            <p className="text-[10px] text-red-500 font-black uppercase tracking-[0.8em] mt-2 animate-pulse">Aeternus Connectivity Mode Active</p>
                        </div>
                        <div className="flex gap-4 p-1 bg-white/5 rounded-2xl border border-white/5">
                            <TabBtn active={activeTab === 'guilds'} onClick={() => setActiveTab('guilds')} label="Neural Guilds" icon={<Users className="w-4 h-4" />} />
                            <TabBtn active={activeTab === 'marketplace'} onClick={() => setActiveTab('marketplace')} label="Marketplace" icon={<ShoppingBag className="w-4 h-4" />} />
                        </div>
                    </div>
                    <button onClick={onClose} className="p-6 bg-white/5 rounded-3xl hover:bg-white/10 transition-all border border-white/5">
                        <Globe className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 p-12">
                    {activeTab === 'guilds' ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            <div className="space-y-8">
                                <h3 className="text-[10px] font-black text-red-500 uppercase tracking-[0.5em] mb-10">Active Guild Operations</h3>
                                {guilds.map((guild, i) => (
                                    <div key={i} className="group bg-black/40 p-8 rounded-[2rem] border border-white/5 hover:border-red-500/50 transition-all flex items-center justify-between cursor-pointer">
                                        <div className="flex items-center gap-8">
                                            <div className="w-20 h-20 bg-zinc-800 rounded-3xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform shadow-2xl border border-white/10 italic">
                                                {guild.emblem}
                                            </div>
                                            <div>
                                                <p className="text-2xl font-bold group-hover:text-red-500 transition-colors">{guild.name}</p>
                                                <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                                                    <Users className="w-3 h-3" /> {guild.members.toLocaleString()} Architectsmanifesting
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Global Rank</p>
                                            <p className="text-3xl font-netflix text-white tracking-tighter group-hover:text-red-500 transition-colors shadow-red-500/50 shadow-sm">#{guild.rank}</p>
                                            {guild.rank === 1 && <Sparkles className="w-4 h-4 text-yellow-500 inline ml-2 animate-bounce" />}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="bg-gradient-to-br from-red-600/10 to-transparent p-12 rounded-[3.5rem] border border-red-500/20 flex flex-col justify-center text-center">
                                <Sword className="w-20 h-20 text-red-600 mx-auto mb-8 animate-pulse" />
                                <h4 className="text-3xl font-bold mb-4">Neural War: Zero Limit</h4>
                                <p className="text-gray-400 leading-relaxed mb-8 italic">
                                    Join a guild to participate in weekly AI-assisted worldbuilding competitions. Win exclusive DNA traits and marketplace credits.
                                </p>
                                <button className="w-full bg-red-600 text-white font-black py-5 rounded-2xl tracking-[0.2em] shadow-xl shadow-red-900/20 hover:bg-red-500 transition-all uppercase">
                                    Engage Protocol
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {assets.map((asset, i) => (
                                <div key={i} className="group bg-black/40 rounded-3xl overflow-hidden border border-white/5 hover:border-red-500/50 transition-all">
                                    <div className="aspect-video relative overflow-hidden">
                                        <img src={asset.preview} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={asset.title} />
                                        <div className="absolute top-4 right-4 bg-black/60 px-3 py-1 rounded-full text-[10px] font-bold text-red-500 backdrop-blur-md">
                                            {asset.type}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h5 className="font-bold text-lg mb-4 truncate">{asset.title}</h5>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-yellow-500">
                                                <Zap className="w-4 h-4 fill-yellow-500" />
                                                <span className="font-black tracking-widest text-sm">{asset.price} XP</span>
                                            </div>
                                            <button
                                                onClick={() => handlePurchase(asset.price)}
                                                className="p-3 bg-white/5 rounded-xl hover:bg-red-600 transition-colors"
                                            >
                                                <ShoppingBag className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const TabBtn = ({ active, onClick, label, icon }: any) => (
    <button onClick={onClick} className={`flex items-center gap-3 px-8 py-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${active ? 'bg-red-600 text-white shadow-xl' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
        }`}>
        {icon} {label}
    </button>
)

export default SocialHub;
