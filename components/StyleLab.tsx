
import React, { useState } from 'react';
import { Sparkles, Zap, Brain, Database, ArrowRight, Dna, Layers, Ghost } from 'lucide-react';

interface StyleLabProps {
    onClose: () => void;
    onDnaExtracted: (dna: string) => void;
    onSaveDna: (name: string, dna: string) => void;
}

const StyleLab: React.FC<StyleLabProps> = ({ onClose, onDnaExtracted, onSaveDna }) => {
    const [targetStyle, setTargetStyle] = useState('');
    const [isExtracting, setIsExtracting] = useState(false);
    const [extractedDna, setExtractedDna] = useState<string | null>(null);
    const [dnaName, setDnaName] = useState('');
    const [isSaved, setIsSaved] = useState(false);

    const handleExtract = async () => {
        if (!targetStyle) return;
        setIsExtracting(true);
        // Simulated Neural Reverse Engineering
        setTimeout(() => {
            const dna = `[STYLE_SEED: ${Math.random().toString(36).substring(7).toUpperCase()}] ${targetStyle}:: CinematicLighting:: MacroFocus:: Grain(0.15):: Palette(Vyborg-Noir)`;
            setExtractedDna(dna);
            setIsExtracting(false);
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-[400] bg-black/95 flex items-center justify-center p-8 animate-in zoom-in duration-300">
            <div className="w-full max-w-4xl bg-zinc-900 border border-red-500/20 rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(229,9,20,0.1)] flex flex-col">
                <div className="p-10 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-red-600/10 to-transparent">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-900/40">
                            <Dna className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-netflix tracking-widest uppercase">Style Lab</h2>
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em]">Neural DNA Extraction</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-4 hover:bg-white/5 rounded-full transition-all">
                        <Ghost className="w-6 h-6 text-gray-500" />
                    </button>
                </div>

                <div className="p-10 space-y-10">
                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Manifest Target Aesthetic</label>
                        <div className="relative">
                            <input
                                value={targetStyle}
                                onChange={(e) => setTargetStyle(e.target.value)}
                                placeholder="Describe a vibe to reverse engineer (e.g. '1970s Dark Fantasy VHS Rip')"
                                className="w-full bg-black/50 border border-white/10 rounded-2xl py-6 px-8 text-xl focus:outline-none focus:border-red-500 transition-all font-light italic"
                            />
                            <button
                                onClick={handleExtract}
                                disabled={isExtracting || !targetStyle}
                                className="absolute right-3 top-1/2 -translate-y-1/2 bg-red-600 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-500 transition-all shadow-xl disabled:opacity-50"
                            >
                                {isExtracting ? 'Extracting...' : 'Run Neural Scan'}
                            </button>
                        </div>
                    </div>

                    {extractedDna ? (
                        <div className="p-8 bg-red-600/5 border border-red-600/20 rounded-3xl animate-in slide-in-from-bottom duration-500">
                            <div className="flex items-center gap-4 mb-6">
                                <Brain className="w-5 h-5 text-red-500" />
                                <h4 className="font-bold text-gray-200">Manifested Prompt DNA</h4>
                            </div>
                            <div className="bg-black/80 p-6 rounded-2xl border border-white/5 font-mono text-xs text-red-500 leading-relaxed mb-6 break-all">
                                {extractedDna}
                            </div>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => onDnaExtracted(extractedDna)}
                                    className="flex-1 bg-white text-black font-black py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-red-600 hover:text-white transition-all group"
                                >
                                    Manifest in Studio <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <div className="flex-1 flex gap-2">
                                    <input
                                        value={dnaName}
                                        onChange={e => setDnaName(e.target.value)}
                                        placeholder="Name this DNA..."
                                        className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 text-xs outline-none focus:border-red-500"
                                    />
                                    <button
                                        onClick={() => {
                                            if (!dnaName) return;
                                            onSaveDna(dnaName, extractedDna);
                                            setIsSaved(true);
                                        }}
                                        disabled={isSaved || !dnaName}
                                        className={`px-6 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isSaved ? 'bg-green-600 text-white' : 'bg-red-600/10 text-red-500 border border-red-500/20 hover:bg-red-600 hover:text-white'}`}
                                    >
                                        {isSaved ? 'Locked' : 'Lock DNA'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-6">
                            <LabCard
                                icon={<Layers className="w-6 h-6 text-blue-500" />}
                                title="Aura Separation"
                                desc="Isolate brush strokes and ink weight from existing prompts."
                            />
                            <LabCard
                                icon={<Database className="w-6 h-6 text-purple-500" />}
                                title="Training Set Bridge"
                                desc="Map target styles to verified Gemini-1.5-Pro tokens."
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const LabCard = ({ icon, title, desc }: any) => (
    <div className="bg-white/5 border border-white/5 p-8 rounded-3xl hover:bg-white/10 transition-all">
        <div className="mb-4">{icon}</div>
        <h5 className="font-bold mb-2">{title}</h5>
        <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
    </div>
)

export default StyleLab;
