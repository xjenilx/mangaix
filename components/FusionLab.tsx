
import React, { useState, useMemo } from 'react';
import { Sparkles, Zap, Flame, Wind, Droplets, Ghost, Dna, ArrowRight, X } from 'lucide-react';

interface FusionLabProps {
    onClose: () => void;
    onFusionManifested: (dna: string) => void;
}

const FusionLab: React.FC<FusionLabProps> = ({ onClose, onFusionManifested }) => {
    const [dna1, setDna1] = useState('');
    const [dna2, setDna2] = useState('');
    const [isFusing, setIsFusing] = useState(false);
    const [fusionResult, setFusionResult] = useState<string | null>(null);

    const handleFusion = () => {
        if (!dna1 || !dna2) return;
        setIsFusing(true);
        setTimeout(() => {
            const result = `[OMEGA_FUSION: ${Math.random().toString(36).substring(7).toUpperCase()}] -> ${dna1.split('::')[0]} + ${dna2.split('::')[0]} :: Hyper-Cohesion(1.5) :: Volumetric Atmos :: Temporal Ghosting`;
            setFusionResult(result);
            setIsFusing(false);
        }, 3000);
    };

    return (
        <div className="fixed inset-0 z-[500] bg-black/98 backdrop-blur-3xl flex items-center justify-center p-8 animate-in fade-in zoom-in duration-500">
            <div className="w-full max-w-6xl h-[80vh] bg-zinc-950 border border-white/5 rounded-[4rem] shadow-[0_0_200px_rgba(255,255,255,0.05)] overflow-hidden flex flex-col relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 opacity-20" />

                {/* Header */}
                <div className="p-12 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-fuchsia-600 flex items-center justify-center shadow-2xl">
                            <Zap className="w-8 h-8 text-white animate-pulse" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-netflix tracking-[0.2em] uppercase">Fusion Lab</h2>
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.6em] mt-1">Omegafold DNA Breeding Protocol</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-6 hover:bg-white/5 rounded-full transition-all group">
                        <X className="w-8 h-8 text-gray-600 group-hover:text-white" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 flex p-12 gap-12 overflow-hidden">
                    {/* Inputs Section */}
                    <div className="w-96 space-y-8">
                        <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Target DNA Seeds</h3>
                        <FusionInput label="Primary DNA" value={dna1} onChange={setDna1} icon={<Dna className="text-red-500" />} />
                        <div className="flex justify-center">
                            <PlusIcon className="w-6 h-6 text-gray-700" />
                        </div>
                        <FusionInput label="Secondary DNA" value={dna2} onChange={setDna2} icon={<Dna className="text-blue-500" />} />

                        <button
                            onClick={handleFusion}
                            disabled={isFusing || !dna1 || !dna2}
                            className="w-full h-24 bg-white text-black font-black rounded-3xl text-xl tracking-widest uppercase hover:bg-indigo-600 hover:text-white transition-all shadow-2xl disabled:opacity-20 flex items-center justify-center gap-4"
                        >
                            {isFusing ? <Loader /> : <>Breeding Manifest <ArrowRight /></>}
                        </button>
                    </div>

                    {/* Visualization / Results */}
                    <div className="flex-1 bg-white/5 border border-white/5 rounded-[3.5rem] p-12 flex flex-col items-center justify-center relative overflow-hidden group">
                        {!fusionResult && !isFusing && (
                            <div className="text-center opacity-20">
                                <Ghost className="w-32 h-32 mx-auto mb-8 animate-bounce" />
                                <p className="text-sm font-black uppercase tracking-[0.5em]">Awaiting Molecular Alignment</p>
                            </div>
                        )}

                        {isFusing && (
                            <div className="flex flex-col items-center gap-12 animate-in fade-in transition-all">
                                <div className="relative">
                                    <div className="w-32 h-32 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                                    <div className="absolute inset-0 w-32 h-32 border-4 border-fuchsia-600 border-b-transparent rounded-full animate-spin [animation-direction:reverse] opacity-50" />
                                </div>
                                <p className="text-xs font-black uppercase tracking-[1em] text-indigo-500 animate-pulse">Cross-Breeding DNA</p>
                            </div>
                        )}

                        {fusionResult && (
                            <div className="w-full animate-in zoom-in duration-700 text-center">
                                <Sparkles className="w-16 h-16 text-yellow-500 mx-auto mb-8" />
                                <h4 className="text-2xl font-bold mb-6 italic text-gray-300">New Legendary Manifestation Manifest</h4>
                                <div className="bg-black/80 p-8 rounded-[2.5rem] border border-white/10 font-mono text-xs text-indigo-400 leading-relaxed mb-10 break-all select-all">
                                    {fusionResult}
                                </div>
                                <button
                                    onClick={() => onFusionManifested(fusionResult)}
                                    className="bg-indigo-600 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-2xl shadow-indigo-900/40"
                                >
                                    Manifested to Studio
                                </button>
                            </div>
                        )}

                        {/* Background elements */}
                        <div className={`absolute inset-0 bg-gradient-radial from-indigo-600/10 to-transparent transition-opacity duration-1000 ${isFusing ? 'opacity-100' : 'opacity-0'}`} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const FusionInput = ({ label, value, onChange, icon }: any) => (
    <div className="space-y-3">
        <div className="flex items-center gap-3 ml-2">
            {icon}
            <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{label}</label>
        </div>
        <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste Neural DNA..."
            className="w-full bg-black/50 border border-white/5 rounded-3xl p-6 text-sm h-32 focus:outline-none focus:border-indigo-600 transition-all font-mono resize-none"
        />
    </div>
);

const PlusIcon = (props: any) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
);

const Loader = () => (
    <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" />
);

export default FusionLab;
