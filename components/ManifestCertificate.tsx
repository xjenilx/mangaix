
import React from 'react';
import { Award, ShieldCheck, Download, Share2, Sparkles, Zap, Brain, X } from 'lucide-react';
import { MangaProject } from '../types';

interface ManifestCertificateProps {
    project: MangaProject;
    onClose: () => void;
}

const ManifestCertificate: React.FC<ManifestCertificateProps> = ({ project, onClose }) => {
    return (
        <div className="fixed inset-0 z-[700] bg-black/90 backdrop-blur-xl flex items-center justify-center p-8 animate-in zoom-in duration-500">
            <div className="w-full max-w-4xl aspect-[1.414/1] bg-white p-12 relative shadow-[0_0_100px_rgba(255,255,255,0.2)] overflow-hidden">
                {/* Border Decor */}
                <div className="absolute inset-0 border-[20px] border-double border-zinc-900 m-8" />
                <div className="absolute top-20 right-20 opacity-5">
                    <Brain className="w-64 h-64 text-black" />
                </div>

                {/* Content */}
                <div className="relative h-full border border-zinc-300 m-12 p-16 flex flex-col items-center text-center text-zinc-900 border-dashed">
                    <div className="mb-8">
                        <ShieldCheck className="w-20 h-20 text-red-600 mx-auto" />
                    </div>

                    <h1 className="text-sm font-black uppercase tracking-[1em] mb-12 text-zinc-500">Certificate of Neural Manifestation</h1>

                    <p className="text-xs uppercase tracking-widest mb-4">This document acknowledges that</p>
                    <h2 className="text-5xl font-netflix mb-8 tracking-tighter">PROJECT: {project.title.toUpperCase()}</h2>

                    <p className="max-w-xl text-sm leading-relaxed mb-12 font-serif italic text-zinc-600">
                        "Has been successfully manifested through the Omegafold Protocol. The stylistic markers, narrative cohesion, and neural resonance have been validated to the Top 1% tier of digital architecture."
                    </p>

                    <div className="grid grid-cols-3 gap-12 w-full mt-auto">
                        <div className="text-center">
                            <p className="text-[8px] font-black uppercase tracking-widest text-zinc-400 mb-2">Fidelity Score</p>
                            <p className="text-xl font-bold font-mono">{(project.neuralMetrics?.fidelity || 1.0).toFixed(2)}</p>
                        </div>
                        <div className="text-center relative">
                            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                                <Award className="w-16 h-16 text-yellow-600 rotate-12" />
                            </div>
                            <p className="text-[8px] font-black uppercase tracking-widest text-zinc-400 mb-2">Platform Rank</p>
                            <p className="text-xl font-bold font-mono">OMEGA</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[8px] font-black uppercase tracking-widest text-zinc-400 mb-2">Manifest Date</p>
                            <p className="text-xl font-bold font-mono">{new Date().toLocaleDateString()}</p>
                        </div>
                    </div>

                    <div className="absolute bottom-12 right-12 flex gap-4 no-print">
                        {/* Controls (hidden in print ideally) */}
                        <button onClick={onClose} className="p-4 bg-zinc-100 rounded-full hover:bg-zinc-200 transition-all text-zinc-500"><X className="w-5 h-5" /></button>
                    </div>
                </div>

                {/* Holographic Sticker */}
                <div className="absolute bottom-24 left-24 w-24 h-24 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-full opacity-20 blur-xl animate-pulse" />
                <div className="absolute bottom-28 left-28 w-16 h-16 border-2 border-zinc-200 rounded-full flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-zinc-300" />
                </div>
            </div>

            <div className="fixed bottom-12 flex gap-4">
                <button onClick={() => window.print()} className="bg-white text-black px-10 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 shadow-2xl hover:scale-105 transition-all">
                    <Download className="w-5 h-5" /> Export Manifest
                </button>
                <button className="bg-zinc-900 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 shadow-2xl hover:scale-105 transition-all border border-white/10">
                    <Share2 className="w-5 h-5" /> Guild Share
                </button>
            </div>
        </div>
    );
};

export default ManifestCertificate;
