import React, { useState, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, Radio, Sparkles } from 'lucide-react';

export const BackgroundAudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(50);
  const [expanded, setExpanded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // YouTube Video ID provided by user: hOUw2tF7agM
  const videoId = 'hOUw2tF7agM';

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 transition-all duration-300">
      
      {/* Hidden YouTube Iframe Embed for Audio Stream */}
      <div className="hidden">
        {isPlaying && (
          <iframe
            ref={iframeRef}
            width="100"
            height="100"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}&enablejsapi=1&mute=${isMuted ? 1 : 0}`}
            title="Falcon Background Audio"
            allow="autoplay"
          />
        )}
      </div>

      {/* Floating Audio Controller Badge */}
      <div className="bg-slate-900/90 backdrop-blur-xl border border-cyan-500/40 rounded-2xl shadow-xl shadow-cyan-950/60 p-2.5 text-slate-200 flex items-center space-x-3">
        
        {/* Animated Sound Wave / Music Icon */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="relative group p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 transition-all"
          title="Toggle Ambient Audio Controls"
        >
          <div className="flex items-center space-x-1">
            {isPlaying ? (
              <div className="flex items-end space-x-0.5 h-4 w-5 justify-center">
                <span className="w-1 bg-cyan-400 rounded-full h-full animate-bounce"></span>
                <span className="w-1 bg-blue-400 rounded-full h-2/3 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1 bg-cyan-300 rounded-full h-4/5 animate-bounce [animation-delay:0.4s]"></span>
              </div>
            ) : (
              <Radio className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            )}
          </div>
          {isPlaying && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
          )}
        </button>

        {/* Audio Status & Title */}
        <div className="text-left hidden sm:block">
          <div className="flex items-center space-x-1.5">
            <span className="text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
              Corporate Ambient
            </span>
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono">
              YouTube Audio
            </span>
          </div>
          <p className="text-xs font-medium text-slate-200 truncate max-w-[140px]">
            Falcon Chemicals Soundtrack
          </p>
        </div>

        {/* Play / Pause Toggle */}
        <button
          onClick={togglePlay}
          className={`p-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-md ${
            isPlaying
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
              : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-cyan-500/20'
          }`}
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">Play Ambient</span>
            </>
          )}
        </button>

        {/* Mute Button */}
        {isPlaying && (
          <button
            onClick={toggleMute}
            className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-red-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-cyan-400" />
            )}
          </button>
        )}
      </div>

      {/* Expanded Control Menu */}
      {expanded && (
        <div className="mt-2 bg-slate-900/95 backdrop-blur-xl border border-cyan-500/30 rounded-xl p-3 shadow-2xl text-xs text-slate-300 space-y-2 animate-fadeIn max-w-xs">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Source Track</span>
            <a
              href="https://www.youtube.com/watch?v=hOUw2tF7agM"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline flex items-center space-x-1"
            >
              <span>Watch on YouTube</span>
              <Sparkles className="w-3 h-3" />
            </a>
          </div>
          <p className="text-[11px] text-slate-400 leading-snug">
            Background corporate audio enhancement for Falcon Chemicals presentation.
          </p>
        </div>
      )}
    </div>
  );
};
