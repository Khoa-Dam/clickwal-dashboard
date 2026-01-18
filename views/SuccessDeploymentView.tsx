
import React from 'react';

interface SuccessDeploymentViewProps {
  onBackToDashboard: () => void;
}

const SuccessDeploymentView: React.FC<SuccessDeploymentViewProps> = ({ onBackToDashboard }) => {
  return (
    <div className="flex flex-col items-center py-4 md:py-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="max-w-[800px] w-full flex flex-col items-center">
        {/* Success Badge */}
        <div className="mb-6 flex items-center gap-2 bg-emerald-500/10 text-emerald-500 px-4 py-1.5 rounded-full border border-emerald-500/20 shadow-sm shadow-emerald-500/5">
          <span className="material-symbols-outlined text-[20px] font-bold">check_circle</span>
          <span className="text-xs font-bold tracking-widest uppercase">Live on Walrus Protocol</span>
        </div>

        {/* Headline & MetaText */}
        <h1 className="text-slate-900 dark:text-white tracking-tight text-4xl md:text-5xl font-black leading-tight text-center pb-3">Deployment Successful!</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-normal leading-normal pb-10 text-center max-w-[500px]">
          Your AI agent has been compiled, stored on Walrus, and is now globally accessible.
        </p>

        {/* Celebration Card */}
        <div className="w-full mb-10">
          <div className="flex flex-col rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 transition-transform hover:scale-[1.01] duration-500">
            {/* Website Preview */}
            <div className="w-full bg-slate-100 dark:bg-background-dark p-6">
              <div className="w-full aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-inner group relative">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Decentralized website screenshot" src="https://picsum.photos/seed/deployment-success/1280/720"/>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <div className="bg-primary/90 text-white p-4 rounded-full shadow-xl">
                        <span className="material-symbols-outlined text-4xl">open_in_new</span>
                    </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 bg-white dark:bg-card-dark">
              <div className="flex-1">
                <p className="text-slate-900 dark:text-white text-2xl font-black leading-tight mb-2">Portfolio Agent v1.0</p>
                <div className="flex items-center gap-2 text-primary font-bold group cursor-pointer">
                  <span className="truncate text-sm md:text-base group-hover:underline">https://walrus-explorer.io/blob/0x7a...bc3</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </div>
              </div>
              
              <button className="flex items-center justify-center gap-2 rounded-xl h-14 px-8 bg-primary text-background-dark text-base font-black transition-all hover:opacity-90 active:scale-95 shadow-xl shadow-primary/20 shrink-0">
                <span>Open Live Site</span>
                <span className="material-symbols-outlined font-black">rocket_launch</span>
              </button>
            </div>
          </div>
        </div>

        {/* Technical Metadata Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors group">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Blob ID</span>
              <button className="text-primary hover:text-white flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest transition-colors">
                <span className="material-symbols-outlined text-sm">content_copy</span>
                <span>Copy</span>
              </button>
            </div>
            <p className="font-mono text-sm text-slate-400 group-hover:text-white transition-colors truncate">0x7a523b8f9e1c4d2a6b...bc3</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors group">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Object ID</span>
              <button className="text-primary hover:text-white flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest transition-colors">
                <span className="material-symbols-outlined text-sm">content_copy</span>
                <span>Copy</span>
              </button>
            </div>
            <p className="font-mono text-sm text-slate-400 group-hover:text-white transition-colors truncate">0x992fa12003c...ff01a</p>
          </div>
        </div>

        {/* Next Steps Section */}
        <div className="w-full border-t border-white/5 pt-12 mb-12">
          <h3 className="text-white text-xl font-black mb-8 text-center md:text-left tracking-tight">What's next?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex flex-col items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/[0.08] transition-all group text-left">
              <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-background-dark transition-all duration-500">
                <span className="material-symbols-outlined text-2xl font-bold">language</span>
              </div>
              <div>
                <p className="text-white font-black text-sm uppercase tracking-wide">Link SuiNS Domain</p>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed font-medium">Replace the blob URL with a custom domain on the Sui network.</p>
              </div>
            </button>
            
            <button className="flex flex-col items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/[0.08] transition-all group text-left">
              <div className="size-12 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-all duration-500">
                <span className="material-symbols-outlined text-2xl font-bold">share</span>
              </div>
              <div>
                <p className="text-white font-black text-sm uppercase tracking-wide">Share on X</p>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed font-medium">Tell the developer community about your decentralized deployment.</p>
              </div>
            </button>
            
            <button className="flex flex-col items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/[0.08] transition-all group text-left">
              <div className="size-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-background-dark transition-all duration-500">
                <span className="material-symbols-outlined text-2xl font-bold">search</span>
              </div>
              <div>
                <p className="text-white font-black text-sm uppercase tracking-wide">Walrus Explorer</p>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed font-medium">Verify your raw blob data and check decentralized storage health.</p>
              </div>
            </button>
          </div>
        </div>

        {/* Footer Action */}
        <button 
            onClick={onBackToDashboard}
            className="text-slate-500 hover:text-white font-bold flex items-center gap-2 transition-all hover:-translate-x-1 group uppercase text-[11px] tracking-[0.2em]"
        >
          <span className="material-symbols-outlined text-lg group-hover:text-primary">arrow_back</span>
          <span>Back to Dashboard</span>
        </button>
      </div>
    </div>
  );
};

export default SuccessDeploymentView;
