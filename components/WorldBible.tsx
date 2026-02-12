
import React, { useState, useEffect } from 'react';
import { BookOpen, User, Map, Scroll, Zap, X, Sparkles, Brain, Loader2 } from 'lucide-react';
import { MangaProject } from '../types';
import { consultDirector } from '../services/gemini';

interface WorldBibleProps {
    project: MangaProject;
    onClose: () => void;
}

const WorldBible: React.FC<WorldBibleProps> = ({ project, onClose }) => {
    const [lore, setLore] = useState<Record<string, string>>({
        'Setting': 'The floating cities of Neo-Kodansha, governed by AI-shoguns.',
        'Characters': project.script.match(/\[(.*?)\]/g)?.join(', ') || 'Unknown Manifestations'
    });
    const [isGenerating, setIsGenerating] = useState(false);
    const [activeTab, setActiveTab] = useState<'lore' | 'map' | 'timeline'>('lore');

    const expandLore = async (topic: string) => {
        setIsGenerating(true);
        const result = await consultDirector([], `Expand the world lore for "${topic}" in the context of: ${project.script.substring(0, 500)}`);
        setLore(prev => ({ ...prev, [topic]: result }));
        setIsGenerating(false);
    };

    return (
        <div className="fixed inset-0 z-[600] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-12 animate-in fade-in duration-700">
            <div className="w-full max-w-7xl h-full bg-[#050505] border border-white/5 rounded-[5rem] overflow-hidden flex flex-col shadow-[0_0_150px_rgba(34,197,94,0.1)]">
                {/* Header */}
                <div className="p-16 border-b border-white/5 flex items-center justify-between glass-effect">
                    <div className="flex items-center gap-8">
                        <div className="w-20 h-20 rounded-3xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                            <BookOpen className="w-10 h-10 text-green-500" />
                        </div>
                        <div>
                            <h2 className="text-5xl font-netflix text-white tracking-widest uppercase">Neural World Bible</h2>
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.8em] mt-2">Lore Manifestation for {project.title}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-8 hover:bg-white/5 rounded-full transition-all group">
                        <X className="w-10 h-10 text-gray-700 group-hover:text-white" />
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex px-16 py-8 border-b border-white/5 gap-12 bg-white/2 overflow-x-auto no-scrollbar">
                    <BibleTab active={activeTab === 'lore'} icon={<Scroll />} label="Axioms & Lore" onClick={() => setActiveTab('lore')} />
                    <BibleTab active={activeTab === 'map'} icon={<Map />} label="Spatial Mapping" onClick={() => setActiveTab('map')} />
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-16 space-y-12">
                    {activeTab === 'lore' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {Object.entries(lore).map(([topic, content]) => (
                                <div key={topic} className="p-10 bg-white/2 border border-white/5 rounded-[3rem] space-y-6 group hover:border-green-500/20 transition-all">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-black uppercase tracking-[0.2em] text-green-500">{topic}</h3>
                                        <button
                                            onClick={() => expandLore(topic)}
                                            className="p-3 bg-white/5 rounded-2xl hover:bg-green-600 transition-all"
                                        >
                                            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    <p className="text-lg text-gray-400 leading-relaxed font-light italic">"{content}"</p>
                                </div>
                            ))}
                            <button
                                onClick={() => expandLore('Conflict')}
                                className="p-10 border-2 border-dashed border-white/5 rounded-[3rem] flex flex-col items-center justify-center gap-4 hover:bg-white/5 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-green-500/50 transition-all">
                                    <Zap className="w-6 h-6 text-gray-600 group-hover:text-green-500" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-gray-600 group-hover:text-white">Expand Narrative Anchor</span>
                            </button>
                        </div>
                    )}

                    {activeTab === 'map' && (
                        <div className="h-full flex items-center justify-center opacity-30">
                            <div className="text-center">
                                <Brain className="w-32 h-32 mx-auto mb-8 animate-pulse text-green-500" />
                                <p className="text-sm font-black uppercase tracking-[1em]">Scanning Script for Spatial Nodes...</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const BibleTab = ({ active, icon, label, onClick }: any) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-4 pb-4 border-b-2 transition-all ${active ? 'border-green-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
    >
        <span className={active ? 'text-green-500' : ''}>{icon}</span>
        <span className="text-sm font-black uppercase tracking-widest">{label}</span>
    </button>
);

export default WorldBible;
