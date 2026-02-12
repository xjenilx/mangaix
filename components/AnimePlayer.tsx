
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Maximize2, X, Settings, FastForward } from 'lucide-react';
import { MangaProject } from '../types';

interface AnimePlayerProps {
    project: MangaProject;
    onClose: () => void;
}

const AnimePlayer: React.FC<AnimePlayerProps> = ({ project, onClose }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration] = useState(120); // Simulated 2 min duration
    const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
    const videoRef = useRef<HTMLVideoElement>(null);

    const togglePlay = () => setIsPlaying(!isPlaying);

    useEffect(() => {
        let interval: any;
        if (isPlaying) {
            interval = setInterval(() => {
                setCurrentTime(t => {
                    if (t >= duration) {
                        setIsPlaying(false);
                        return 0;
                    }
                    return t + 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, duration]);

    const scenes = project.panels.filter(p => p.videoUrl);

    return (
        <div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-6">
            <div className="relative w-full max-w-6xl aspect-video bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                {/* Main Video View */}
                <div className="absolute inset-0">
                    {scenes[currentSceneIndex]?.videoUrl ? (
                        <video
                            ref={videoRef}
                            src={scenes[currentSceneIndex].videoUrl}
                            autoPlay
                            loop
                            muted
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-black">
                            <div className="w-20 h-20 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-6" />
                            <p className="text-gray-500 font-netflix tracking-widest text-xl">Manifesting Neural Scene...</p>
                        </div>
                    )}
                </div>

                {/* Ambient CRT Overlays */}
                <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,118,0.06))] bg-[size:100%_2px,3px_100%]" />

                {/* Header Control */}
                <div className="absolute top-0 left-0 right-0 p-8 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-4">
                        <h2 className="text-3xl font-netflix text-white tracking-widest">{project.title}</h2>
                        <span className="px-2 py-1 bg-red-600 rounded text-[10px] font-black uppercase">AI Episode</span>
                    </div>
                    <button onClick={onClose} className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Bottom Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-white/10 rounded-full mb-8 relative cursor-pointer">
                        <div
                            className="absolute h-full bg-red-600 rounded-full"
                            style={{ width: `${(currentTime / duration) * 100}%` }}
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-8">
                            <button onClick={togglePlay} className="text-white hover:scale-110 transition-transform">
                                {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white" />}
                            </button>
                            <div className="flex items-center gap-6">
                                <SkipBack className="w-5 h-5 opacity-40 hover:opacity-100 cursor-pointer" />
                                <SkipForward className="w-5 h-5 opacity-40 hover:opacity-100 cursor-pointer" />
                                <Volume2 className="w-5 h-5" />
                            </div>
                            <div className="text-sm font-medium text-gray-400 font-mono">
                                {Math.floor(currentTime / 60)}:{String(currentTime % 60).padStart(2, '0')} / 2:00
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <span className="text-xs font-bold text-red-500 uppercase tracking-widest border border-red-500/30 px-3 py-1 rounded-full bg-red-500/5">
                                {project.genre}
                            </span>
                            <Settings className="w-5 h-5 opacity-60 hover:opacity-100 cursor-pointer" />
                            <Maximize2 className="w-5 h-5 opacity-60 hover:opacity-100 cursor-pointer" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Scene Selector */}
            <div className="mt-12 w-full max-w-6xl grid grid-cols-5 gap-6">
                {project.panels.map((p, i) => (
                    <div
                        key={p.id}
                        onClick={() => setCurrentSceneIndex(i)}
                        className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all ${currentSceneIndex === i ? 'border-red-600 scale-105 shadow-xl' : 'border-transparent opacity-50 hover:opacity-80'
                            }`}
                    >
                        <img src={p.imageUrl} className="w-full aspect-video object-cover" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AnimePlayer;
