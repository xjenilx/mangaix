
import React, { useState } from 'react';
import { X, Layers, ArrowRight, Sparkles, Zap, Trash2, Globe, Disc } from 'lucide-react';
import { MangaProject, MangaPanel } from '../types';

interface MultiversalVaultProps {
    projects: MangaProject[];
    onClose: () => void;
    onAssetImported: (panel: MangaPanel) => void;
}

const MultiversalVault: React.FC<MultiversalVaultProps> = ({ projects, onClose, onAssetImported }) => {
    const [selectedProject, setSelectedProject] = useState<MangaProject | null>(projects[0] || null);
    const [draggedPanel, setDraggedPanel] = useState<MangaPanel | null>(null);

    return (
        <div className="fixed inset-0 z-[650] bg-black/98 backdrop-blur-3xl flex items-center justify-center p-12 animate-in fade-in duration-500">
            <div className="w-full max-w-7xl h-[85vh] bg-zinc-950 border border-white/5 rounded-[4rem] shadow-[0_0_200px_rgba(168,85,247,0.1)] flex flex-col relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 opacity-20" />

                {/* Header */}
                <div className="p-12 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-2xl">
                            <Layers className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-netflix tracking-[0.2em] uppercase">Multiversal Vault</h2>
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.6em] mt-2">Manifest Asset Sync Protocol (Aeternus Tier)</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-6 hover:bg-white/5 rounded-full transition-all group">
                        <X className="w-8 h-8 text-gray-600 group-hover:text-white" />
                    </button>
                </div>

                <div className="flex-1 flex overflow-hidden">
                    {/* Project List */}
                    <div className="w-96 border-r border-white/5 p-10 space-y-6 overflow-y-auto no-scrollbar">
                        <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Neural Matrices</h3>
                        {projects.map(p => (
                            <button
                                key={p.id}
                                onClick={() => setSelectedProject(p)}
                                className={`w-full p-6 rounded-3xl text-left transition-all border ${selectedProject?.id === p.id ? 'bg-purple-600/10 border-purple-500/30' : 'bg-white/2 border-white/5 hover:bg-white/5'}`}
                            >
                                <p className={`text-sm font-bold uppercase tracking-widest ${selectedProject?.id === p.id ? 'text-purple-500' : 'text-gray-400'}`}>{p.title}</p>
                                <p className="text-xs text-gray-600 mt-1">{p.panels.length} Manifestations</p>
                            </button>
                        ))}
                    </div>

                    {/* Asset Grid */}
                    <div className="flex-1 p-12 overflow-y-auto no-scrollbar">
                        {!selectedProject ? (
                            <div className="h-full flex flex-col items-center justify-center opacity-30">
                                <Globe className="w-32 h-32 mb-8 animate-spin-slow" />
                                <p className="text-xs font-black uppercase tracking-[1em]">Awaiting Dimensional Selection</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in slide-in-from-right duration-500">
                                {selectedProject.panels.map(panel => (
                                    <div
                                        key={panel.id}
                                        className="group relative aspect-[2/3] rounded-3xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all cursor-grab active:cursor-grabbing"
                                        draggable
                                        onDragStart={() => setDraggedPanel(panel)}
                                    >
                                        <img src={panel.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Asset" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                                        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-purple-400">Panel Asset</p>
                                            <button
                                                onClick={() => onAssetImported(panel)}
                                                className="p-3 bg-purple-600 rounded-xl text-white shadow-xl hover:scale-110 transition-all"
                                            >
                                                <Zap className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Hint */}
                <div className="p-8 bg-purple-600/5 border-t border-white/5 flex items-center justify-center gap-6">
                    <Sparkles className="w-5 h-5 text-purple-500 animate-pulse" />
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Aeternus Sync: Drag and drop or Manifest assets into your active studio matrix.</p>
                </div>
            </div>
        </div>
    );
};

export default MultiversalVault;
