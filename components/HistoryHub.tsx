
import React from 'react';
import { History, Clock, ArrowRight, Trash2 } from 'lucide-react';
import { MangaProject } from '../types';

interface HistoryHubProps {
    projects: MangaProject[];
    onProjectClick: (project: MangaProject) => void;
}

const HistoryHub: React.FC<HistoryHubProps> = ({ projects, onProjectClick }) => {
    // Extract all panels from all projects to show a "Panel History"
    const allPanels = projects.flatMap(p => p.panels.map(panel => ({ ...panel, projectTitle: p.title, project: p })))
        .sort((a, b) => b.timestamp - a.timestamp);

    return (
        <div className="pt-32 px-10 max-w-[1800px] mx-auto pb-40 animate-in fade-in duration-1000">
            <div className="flex items-center justify-between mb-16">
                <div>
                    <h2 className="text-6xl font-netflix tracking-tighter uppercase mb-2">Manifest History</h2>
                    <p className="text-xs text-gray-500 font-black uppercase tracking-[0.8em]">A Chronological Record of Your Neural Visions</p>
                </div>
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-8 py-4 rounded-3xl">
                    <History className="w-8 h-8 text-red-600" />
                    <div className="text-right">
                        <span className="block text-[10px] text-gray-500 font-black uppercase tracking-widest">Total Manifests</span>
                        <span className="text-2xl font-bold">{allPanels.length}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
                {allPanels.length === 0 ? (
                    <div className="col-span-full h-80 border-2 border-dashed border-white/5 rounded-[3rem] flex flex-col items-center justify-center text-gray-600">
                        <Clock className="w-16 h-16 mb-4 opacity-10" />
                        <p className="text-sm font-black uppercase tracking-widest opacity-20">The timeline is empty. manifest your first masterpiece.</p>
                    </div>
                ) : (
                    allPanels.map((panel, idx) => (
                        <div
                            key={panel.id + idx}
                            onClick={() => onProjectClick(panel.project)}
                            className="group relative aspect-[3/4] bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-red-500/50 shadow-2xl transition-all duration-500 hover:scale-[1.02] cursor-pointer"
                        >
                            <img src={panel.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={panel.prompt} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-all" />

                            <div className="absolute inset-0 p-8 flex flex-col justify-end gap-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                <span className="text-[10px] font-black uppercase tracking-widest text-red-500">{panel.projectTitle}</span>
                                <p className="text-xs italic text-gray-300 line-clamp-2">"{panel.prompt}"</p>
                                <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-2">
                                    <Clock className="w-3 h-3" /> {new Date(panel.timestamp).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {allPanels.length > 0 && (
                <div className="mt-24 p-12 bg-red-600/5 border border-red-500/10 rounded-[4rem] text-center">
                    <h3 className="text-2xl font-bold mb-4 uppercase tracking-[0.2em]">Neural Timeline Integrity</h3>
                    <p className="text-gray-500 max-w-2xl mx-auto italic font-serif">
                        "Your historical manifests are permanently anchored to the MANGAix Divine Tier. Every vision is a building block of your legacy."
                    </p>
                </div>
            )}
        </div>
    );
};

export default HistoryHub;
