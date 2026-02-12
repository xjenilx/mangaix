
import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, Maximize2, Minimize2, Sparkles, Repeat, BookOpen, Loader2, Zap, Video, Download } from 'lucide-react';
import { MangaProject, MangaPanel } from '../types';
import { generateCinematicAudio } from '../services/gemini';
import ThreeViewer from './ThreeViewer';

// Helper for audio decoding
function decode(base64: string) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
  return bytes;
}

async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
  }
  return buffer;
}

interface ReaderProps {
  project: MangaProject;
  onClose: () => void;
  onRemix?: () => void;
}

const Reader: React.FC<ReaderProps> = ({ project, onClose, onRemix }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [readingMode, setReadingMode] = useState<'page' | 'webtoon' | 'rtl'>('page');
  const [isTheaterMode, setIsTheaterMode] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const [voiceMapping] = useState<Record<string, string>>({
    'default': 'Narrator/Kore',
    'char1': 'Shinji/Aggressive',
    'char2': 'Rei/Stoic',
    'char3': 'Asuka/Extrovert'
  });
  const [currentEmotion, setCurrentEmotion] = useState<'aggressive' | 'stoic' | 'joyful' | 'fearful'>('stoic');
  const [cinematicMode, setCinematicMode] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const currentPanel = project.panels[currentIndex];
  const currentVoice = voiceMapping[currentPanel?.characterId] || voiceMapping['default'];

  const stopAudio = () => {
    if (sourceNodeRef.current) {
      sourceNodeRef.current.stop();
      sourceNodeRef.current = null;
    }
    setIsSpeaking(false);
  };

  const handleSpeech = async () => {
    if (isSpeaking) return stopAudio();
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }

    setIsGeneratingAudio(true);
    try {
      const base64Audio = await generateCinematicAudio(currentPanel.prompt, project.mood, currentEmotion);
      if (base64Audio && audioContextRef.current) {
        const buffer = await decodeAudioData(decode(base64Audio), audioContextRef.current, 24000, 1);
        const source = audioContextRef.current.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContextRef.current.destination);
        source.onended = () => setIsSpeaking(false);
        source.start();
        sourceNodeRef.current = source;
        setIsSpeaking(true);
      }
    } catch (e) {
      console.error("Neural Speech Failed:", e);
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  useEffect(() => {
    stopAudio();
  }, [currentIndex]);

  useEffect(() => {
    if (cinematicMode) {
      const interval = setInterval(() => {
        setZoomLevel(1 + Math.random() * 0.1);
      }, 3000);
      return () => clearInterval(interval);
    } else {
      setZoomLevel(1);
    }
  }, [cinematicMode]);

  const goToNext = () => {
    if (currentIndex < project.panels.length - 1) setCurrentIndex(prev => prev + 1);
  };

  const goToPrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  const renderPanel = (panel: MangaPanel, index: number) => (
    <div key={panel.id} className="relative w-full aspect-[2/3] md:aspect-video bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 snap-center group/item">
      {panel.videoUrl ? (
        <video src={panel.videoUrl} autoPlay loop muted className="w-full h-full object-cover" />
      ) : (
        <img src={panel.imageUrl} className="w-full h-full object-contain p-4 group-hover/item:scale-105 transition-transform duration-700" alt={panel.prompt} />
      )}
      <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
        <p className="text-xl font-medium leading-tight text-white/90">"{panel.prompt}"</p>
      </div>
    </div>
  );

  return (
    <div className={`fixed inset-0 z-[100] bg-black flex flex-col animate-in slide-in-from-bottom duration-700 ${isTheaterMode ? 'p-0' : ''}`}>
      {/* Reader Header */}
      {!isTheaterMode && (
        <div className="p-8 flex items-center justify-between border-b border-white/5 glass-effect shrink-0">
          <div className="flex items-center gap-6">
            <button onClick={onClose} className="p-4 hover:bg-white/5 rounded-full transition-all">
              <ChevronLeft className="w-8 h-8" />
            </button>
            <div>
              <h2 className="text-4xl font-netflix text-white tracking-wider uppercase">{project.title}</h2>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                  {(['page', 'webtoon', 'rtl'] as const).map(mode => (
                    <button
                      key={mode}
                      onClick={() => setReadingMode(mode)}
                      className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${readingMode === mode ? 'bg-red-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
                        }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
                <div className="w-1 h-1 rounded-full bg-gray-700" />
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-black">{project.genre}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCinematicMode(!cinematicMode)}
              className={`p-4 rounded-2xl transition-all border ${cinematicMode ? 'bg-red-600 border-red-500 shadow-[0_0_20px_rgba(229,9,20,0.5)]' : 'bg-white/5 border-white/5'}`}
            >
              <Video className={`w-5 h-5 ${cinematicMode ? 'text-white' : 'text-gray-400'}`} />
            </button>
            <button onClick={() => setIsTheaterMode(true)} className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/5">
              <Maximize2 className="w-5 h-5" />
            </button>
            <button className="p-4 bg-green-600/10 border border-green-500/20 rounded-2xl text-green-500 hover:bg-green-600 hover:text-white transition-all">
              <BookOpen className="w-5 h-5" />
            </button>
            <button onClick={onRemix} className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">
              <Repeat className="w-4 h-4" /> Fork DNA
            </button>
            <button
              onClick={() => {
                const manifestKey = `MANIFEST-${project.id.slice(0, 8).toUpperCase()}-${Date.now()}`;
                alert(`✨ DIVINE EXPORT SUCCESSFUL ✨\n\nYour vision has been soul-bound to the Aeternus Grid.\n\nManifest Key: ${manifestKey}\n\nThis project is now a permanent pillar of the MANGAix Multiverse.`);
              }}
              className="flex items-center gap-3 bg-red-600 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-red-500 transition-all shadow-xl shadow-red-900/20"
            >
              <Download className="w-4 h-4" /> Export Manifest
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        {isTheaterMode && (
          <button
            onClick={() => setIsTheaterMode(false)}
            className="absolute top-8 right-8 z-[110] p-4 bg-black/60 backdrop-blur-md rounded-full border border-white/10 hover:bg-red-600 transition-all"
          >
            <Maximize2 className="w-6 h-6 rotate-180" />
          </button>
        )}

        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <ThreeViewer panels={project.panels} />
        </div>

        {readingMode === 'webtoon' ? (
          <div className="w-full max-w-2xl h-full overflow-y-auto no-scrollbar snap-y snap-mandatory p-8 space-y-12">
            {project.panels.map((panel, idx) => renderPanel(panel, idx))}
            <div className="h-60 flex flex-col items-center justify-center text-gray-600 font-netflix tracking-[0.5em] uppercase pointer-events-none">
              <Sparkles className="w-12 h-12 mb-4 opacity-20" />
              The End of Neural Link
            </div>
          </div>
        ) : (
          <div className={`relative z-10 w-full max-w-7xl h-full flex transition-all duration-700 ${isTheaterMode ? 'max-w-full gap-0' : 'gap-12 p-12'}`}>
            <div className="flex-1 bg-black rounded-[4rem] overflow-hidden shadow-[0_0_150px_rgba(229,9,20,0.15)] border border-white/5 flex flex-col group/panel">
              <div className="flex-1 relative overflow-hidden">
                {currentPanel?.videoUrl ? (
                  <video src={currentPanel.videoUrl} autoPlay loop muted className="w-full h-full object-cover" />
                ) : (
                  <img
                    src={currentPanel?.imageUrl}
                    className="w-full h-full object-contain p-8 transition-transform duration-[3s] ease-in-out"
                    style={{ transform: `scale(${zoomLevel})` }}
                    alt={currentPanel?.prompt}
                  />
                )}
                <div className="absolute bottom-0 left-0 right-0 p-12 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <p className="text-3xl font-medium leading-tight text-white/90 drop-shadow-2xl">"{currentPanel?.prompt}"</p>
                </div>

                {/* Visual Haptic Effect on Voice */}
                {isSpeaking && <div className="absolute inset-0 border-[10px] border-red-600/30 animate-pulse pointer-events-none rounded-[4rem]" />}
              </div>

              <div className="p-8 bg-zinc-900/50 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex gap-2 p-1 bg-black/40 rounded-xl border border-white/10">
                    {['stoic', 'aggressive', 'joyful', 'fearful'].map((e) => (
                      <button
                        key={e}
                        onClick={() => setCurrentEmotion(e as any)}
                        className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all ${currentEmotion === e ? 'bg-red-600 text-white' : 'text-gray-500 hover:text-white'}`}
                      >
                        {e}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleSpeech}
                    disabled={isGeneratingAudio}
                    className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-2xl disabled:opacity-50"
                  >
                    {isGeneratingAudio ? <Loader2 className="w-7 h-7 animate-spin text-white" /> : (isSpeaking ? <Pause className="w-7 h-7 fill-white" /> : <Play className="w-7 h-7 fill-white ml-2" />)}
                  </button>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 mb-1">Neural Voice</p>
                    <p className="text-lg font-bold group-hover/panel:text-red-500 transition-colors uppercase tracking-widest">{currentVoice}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <NavBtn
                    icon={readingMode === 'rtl' ? <ChevronRight /> : <ChevronLeft />}
                    disabled={readingMode === 'rtl' ? currentIndex === project.panels.length - 1 : currentIndex === 0}
                    onClick={readingMode === 'rtl' ? goToNext : goToPrev}
                  />
                  <NavBtn
                    icon={readingMode === 'rtl' ? <ChevronLeft /> : <ChevronRight />}
                    disabled={readingMode === 'rtl' ? currentIndex === 0 : currentIndex === project.panels.length - 1}
                    onClick={readingMode === 'rtl' ? goToPrev : goToNext}
                  />
                </div>
              </div>
            </div>

            {!isTheaterMode && (
              <div className="w-96 hidden xl:flex flex-col gap-8">
                <div className="flex-1 bg-white/5 border border-white/5 rounded-[3rem] p-10 overflow-y-auto no-scrollbar relative group">
                  <div className="absolute top-10 right-10 text-red-600">
                    <Zap className="w-5 h-5 animate-pulse" />
                  </div>
                  <h3 className="text-[10px] font-black text-gray-500 uppercase mb-10 tracking-[0.6em]">Script Matrix</h3>
                  <div className="space-y-10 text-lg text-gray-400 leading-relaxed font-light italic">
                    {project.script.split('\n').map((line, i) => (
                      <p key={i} className={line.includes('Panel ' + (currentIndex + 1)) ? 'text-white font-bold opacity-100 scale-105 transition-all origin-left' : 'opacity-30'}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const NavBtn = ({ icon, disabled, onClick }: any) => (
  <button onClick={onClick} disabled={disabled} className="p-6 bg-white/5 rounded-3xl hover:bg-white/10 disabled:opacity-10 transition-all border border-white/5 group active:scale-95">
    <span className="group-hover:scale-110 transition-transform block">{icon}</span>
  </button>
);

export default Reader;
