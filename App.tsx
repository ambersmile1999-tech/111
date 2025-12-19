
import React, { useState, useEffect } from 'react';
import { Scene } from './components/Experience';
import { TreeConfig } from './types';
import { INITIAL_CONFIG, GOLD_METALLIC } from './constants';
import { generateTreeTheme } from './services/geminiService';

const App: React.FC = () => {
  const [config, setConfig] = useState<TreeConfig>(INITIAL_CONFIG);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleInspiration = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    const newTheme = await generateTreeTheme(prompt);
    if (newTheme.themeName) {
      setConfig(prev => ({ ...prev, ...newTheme }));
    }
    setIsGenerating(false);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#011611] text-white">
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <Scene config={config} />
      </div>

      {/* Cinematic Overlay - Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/95 via-transparent to-black/70 z-10" />

      {/* UI Container */}
      <div className="relative z-20 w-full h-full flex flex-col pointer-events-none p-4 md:p-10">
        
        {/* TOP SECTION: Header + Appeal Details */}
        <header className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:justify-between items-start w-full">
          <div className="pointer-events-auto">
            <h1 className="text-2xl md:text-5xl font-serif gold-gradient font-bold tracking-tight">
              St George’s Cathedral
            </h1>
            <p className="text-gold-200/70 uppercase tracking-[0.4em] text-[8px] md:text-xs mt-1 font-semibold">
              Chancel Organ Appeal
            </p>
          </div>

          {/* Desktop Info Card */}
          <div className="hidden md:block w-full md:max-w-[320px] pointer-events-auto bg-black/50 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-2xl">
            <p className="text-[12px] text-gray-300 leading-tight italic">
              "{config.aiDescription}"
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-widest opacity-40">Sacred Heritage</span>
              <button className="gold-bg text-black px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg hover:scale-105 transition-transform">
                Donate Now
              </button>
            </div>
          </div>
        </header>

        {/* MIDDLE SECTION: Large gap for Tree */}
        <div className="flex-1 flex flex-col items-center justify-end pb-8">
          {/* Mobile Only: Donate Button at the base of the tree */}
          <div className="md:hidden pointer-events-auto mb-4">
            <button className="gold-bg text-black px-12 py-3.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(212,175,55,0.3)] active:scale-95 transition-all">
              Donate to the Appeal
            </button>
          </div>
        </div>

        {/* BOTTOM SECTION: Interaction */}
        <footer className="w-full flex justify-center md:justify-start">
          <section className="w-full md:max-w-[340px] pointer-events-auto bg-black/60 md:bg-black/70 backdrop-blur-xl p-5 md:p-6 rounded-3xl border border-[#D4AF37]/20 shadow-2xl">
            <h3 className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold text-[#D4AF37] mb-3">
              Sacred Theme Visualizer
            </h3>
            
            <div className="flex flex-col space-y-3">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe a musical mood..."
                className="w-full bg-[#022c1e]/40 border border-[#D4AF37]/10 rounded-xl p-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#D4AF37] h-16 md:h-20 resize-none transition-all placeholder:text-white/20 text-white"
              />
              <button
                onClick={handleInspiration}
                disabled={isGenerating}
                className={`w-full gold-bg text-black font-bold py-3 rounded-xl uppercase tracking-widest text-[10px] shadow-lg hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50`}
              >
                {isGenerating ? 'Envisioning...' : 'Update Theme'}
              </button>
            </div>
          </section>
        </footer>
      </div>

      {/* Ambient Visual Accents */}
      <div className="absolute top-1/2 left-4 -translate-y-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#D4AF37]/10 to-transparent pointer-events-none hidden md:block" />
      <div className="absolute top-1/2 right-4 -translate-y-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#D4AF37]/10 to-transparent pointer-events-none hidden md:block" />
    </div>
  );
};

export default App;
