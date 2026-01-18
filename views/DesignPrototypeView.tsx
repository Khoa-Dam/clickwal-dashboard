
import React from 'react';
import Header from '../components/Header';

interface DesignPrototypeViewProps {
  onBack: () => void;
  onConvert: () => void;
}

const DesignPrototypeView: React.FC<DesignPrototypeViewProps> = ({ onBack, onConvert }) => {
  // Mode state: 'design' or 'code'
  const [mode, setMode] = React.useState<'design' | 'code'>('design');

  // Wrapper navigation function
  const handleNavigate = (view: string) => {
    if (view === 'ai') {
      onBack();
    }
    // Could add more navigation logic here if needed
  };

  return (
    <div className="fixed inset-0 z-[100] bg-background-dark flex flex-col overflow-hidden font-display animate-in fade-in duration-500">
      {/* Use shared Header component */}
      <Header
        currentView="design-prototype"
        onNavigate={handleNavigate}
        compact={true}
        showSearch={false}
      />

      {/* Design Mode Toolbar */}
      <div className="flex items-center justify-between px-6 py-2 border-b border-border-dark bg-surface-dark/50">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            <span className="font-medium">Back to AI Hub</span>
          </button>
          <div className="h-4 w-[1px] bg-border-dark"></div>
          <span className="text-sm font-semibold text-primary">
            {mode === 'design' ? 'Design Mode' : 'Code Mode'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 dark:bg-surface-dark p-1 rounded-lg border border-slate-200 dark:border-border-dark">
            <button
              onClick={() => setMode('design')}
              className={`px-3 py-1 text-xs font-bold rounded transition-all ${mode === 'design'
                ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
            >
              Design
            </button>
            <button
              onClick={() => setMode('code')}
              className={`px-3 py-1 text-xs font-bold rounded transition-all ${mode === 'code'
                ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
            >
              Code
            </button>
          </div>
          <button className="p-2 text-slate-500 hover:bg-surface-dark rounded-lg transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </div>

      <main className="flex flex-1 overflow-hidden">
        {mode === 'design' ? (
          <>
            {/* Left Panel: AI Assistant Chat */}
            <aside className="w-[400px] flex flex-col border-r border-slate-200 dark:border-border-dark bg-white dark:bg-background-dark/50 backdrop-blur-xl">
              <div className="p-5 border-b border-slate-200 dark:border-border-dark flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">AI Assistant</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Powered by Walrus LLM</p>
                </div>
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-sm">smart_toy</span>
                  </div>
                  <div className="flex flex-col gap-1 items-start">
                    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">ClickWal AI</p>
                    <div className="text-sm leading-relaxed rounded-xl rounded-tl-none px-4 py-3 bg-slate-100 dark:bg-surface-dark border border-slate-200 dark:border-border-dark">
                      Hello! I'm ready to help you build on <span className="text-primary font-bold">Walrus</span>. What kind of interface should we generate today?
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 justify-end">
                  <div className="flex flex-1 flex-col gap-1 items-end">
                    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Developer</p>
                    <div className="text-sm leading-relaxed rounded-xl rounded-tr-none px-4 py-3 bg-primary text-white font-medium shadow-lg shadow-primary/20">
                      Create a modern landing page for a DeFi app on Walrus. Focus on large typography and high-performance data tables.
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-300 dark:bg-slate-700 shrink-0 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-slate-400 to-slate-600" />
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-sm">smart_toy</span>
                  </div>
                  <div className="flex flex-col gap-1 items-start w-full">
                    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">ClickWal AI</p>
                    <div className="text-sm leading-relaxed rounded-xl rounded-tl-none px-4 py-3 bg-slate-100 dark:bg-surface-dark border border-slate-200 dark:border-border-dark w-full">
                      <p className="mb-3">Generating layout based on Sui design principles...</p>
                      <div className="space-y-2">
                        <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full w-full animate-pulse" />
                        <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full w-3/4 animate-pulse" />
                        <div className="flex gap-2 pt-2">
                          <span className="text-[10px] px-2 py-0.5 bg-primary/20 text-primary rounded border border-primary/30">Walrus-Storage</span>
                          <span className="text-[10px] px-2 py-0.5 bg-primary/20 text-primary rounded border border-primary/30">DeFi-UI</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-border-dark">
                <div className="relative">
                  <textarea className="w-full bg-slate-50 dark:bg-surface-dark border-slate-200 dark:border-border-dark rounded-xl py-3 pl-4 pr-12 text-sm focus:ring-primary focus:border-primary transition-all resize-none text-white" placeholder="Refine the design or add logic..." rows={2} />
                  <button className="absolute bottom-3 right-3 p-1.5 bg-primary text-background-dark rounded-lg shadow-md hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-base font-bold">arrow_upward</span>
                  </button>
                </div>
                <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar pb-1">
                  <button className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-slate-200 dark:border-border-dark text-[11px] font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors">
                    Dark Mode Variant
                  </button>
                  <button className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-slate-200 dark:border-border-dark text-[11px] font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors">
                    Add Connect Wallet
                  </button>
                  <button className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-slate-200 dark:border-border-dark text-[11px] font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors">
                    Walrus Style
                  </button>
                </div>
              </div>
            </aside>
          </>
        ) : (
          <>
            {/* Code View */}
            <div className="flex-1 flex flex-col bg-[#1e1e1e]">
              <div className="flex items-center justify-between px-6 py-3 border-b border-border-dark bg-[#252526]">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-slate-300">Generated Code</span>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="material-symbols-outlined text-sm text-emerald-500">check_circle</span>
                    <span>Ready to export</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 text-xs font-bold bg-surface-dark hover:bg-slate-700 text-slate-300 rounded-lg transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">content_copy</span>
                    Copy Code
                  </button>
                  <button className="px-3 py-1.5 text-xs font-bold bg-primary hover:brightness-110 text-white rounded-lg transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">download</span>
                    Export Project
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-6 font-mono text-sm">
                <pre className="text-slate-300">
                  <code>{`import React from 'react';

const WalrusDeFiLanding: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full" />
            <span className="text-xl font-bold text-white">Walrus DeFi</span>
          </div>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-primary transition-colors">Swap</a>
            <a href="#" className="hover:text-primary transition-colors">Liquidity</a>
            <a href="#" className="hover:text-primary transition-colors">Governance</a>
          </nav>
          <button className="px-6 py-2 bg-white text-slate-900 rounded-lg font-bold hover:bg-slate-100 transition-colors">
            Connect Wallet
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-6xl font-black mb-6 leading-tight text-white">
          Liquid Staking<br />
          on <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
            Walrus Protocol
          </span>
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-12">
          High-throughput storage-native finance. Fast, secure, and infinitely scalable.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-8 py-4 bg-primary text-white rounded-xl font-black shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
            Launch App
          </button>
          <button className="px-8 py-4 border border-slate-700 text-white rounded-xl font-bold hover:bg-white/5 transition-all">
            Whitepaper
          </button>
        </div>
      </section>

      {/* Assets Table */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Top Assets</h2>
          <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
            LIVE UPDATES
          </span>
        </div>
        <div className="space-y-4">
          {/* Asset rows would go here */}
        </div>
      </section>
    </div>
  );
};

export default WalrusDeFiLanding;`}</code>
                </pre>
              </div>
            </div>
          </>
        )}

        {/* Right Panel: Visual Canvas */}
        <section className="flex-1 relative bg-slate-50 dark:bg-[#0b1120] canvas-dot-grid flex flex-col items-center overflow-hidden">
          {/* Canvas Toolbar */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-4 px-4 py-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-full shadow-xl z-10">
            <div className="flex items-center gap-1 border-r border-slate-200 dark:border-border-dark pr-3">
              <button className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-lg">devices</span>
              </button>
              <button className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-lg">tablet</span>
              </button>
              <button className="p-1.5 rounded-md bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-lg">desktop_windows</span>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-500">100%</span>
              <button className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500">
                <span className="material-symbols-outlined text-lg">zoom_in</span>
              </button>
            </div>
          </div>

          <div className="w-full h-full overflow-y-auto pt-24 px-12 pb-32 flex flex-col items-center custom-scrollbar">
            <div className="w-full max-w-4xl bg-white dark:bg-surface-dark border-2 border-primary rounded-xl shadow-2xl overflow-hidden relative group">
              <div className="absolute inset-0 border-4 border-primary/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Mock UI Header */}
              <div className="p-6 border-b border-slate-200 dark:border-border-dark flex justify-between items-center bg-white/5">
                <div className="flex items-center gap-2">
                  <div className="size-6 bg-primary rounded-full shadow-lg shadow-primary/30" />
                  <span className="font-extrabold tracking-tight text-white">WALRUS DEFI</span>
                </div>
                <div className="flex gap-6 text-sm font-medium text-slate-400">
                  <span className="hover:text-primary cursor-pointer transition-colors">Swap</span>
                  <span className="hover:text-primary cursor-pointer transition-colors">Liquidity</span>
                  <span className="hover:text-primary cursor-pointer transition-colors">Governance</span>
                </div>
                <button className="px-5 py-2 bg-white text-slate-900 rounded-lg text-sm font-bold hover:bg-slate-100 transition-colors">Connect</button>
              </div>

              {/* Mock UI Hero */}
              <div className="p-12 text-center bg-gradient-to-b from-primary/5 to-transparent">
                <h1 className="text-5xl font-black mb-4 leading-tight text-white">
                  Liquid Staking<br />on <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Walrus Protocol</span>
                </h1>
                <p className="text-slate-500 max-w-md mx-auto mb-8 text-lg">
                  High-throughput storage-native finance. Fast, secure, and infinitely scalable.
                </p>
                <div className="flex justify-center gap-4">
                  <button className="px-8 py-3 bg-primary text-background-dark rounded-xl font-black shadow-lg shadow-primary/20 hover:opacity-90 transition-all">Launch App</button>
                  <button className="px-8 py-3 border border-slate-200 dark:border-border-dark rounded-xl font-bold text-white hover:bg-white/5 transition-all">Whitepaper</button>
                </div>
              </div>

              {/* Mock UI Table */}
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-xl text-white">Top Assets</h3>
                  <span className="text-xs text-primary font-bold bg-primary/10 px-2 py-1 rounded border border-primary/20">LIVE UPDATES</span>
                </div>
                <div className="space-y-4">
                  {[
                    { symbol: 'S', name: 'SUI Token', desc: 'Sui Network Native', price: '$1.84', change: '+12.4%', color: 'bg-blue-500' },
                    { symbol: 'W', name: 'WAL Token', desc: 'Walrus Protocol Native', price: '$0.92', change: '+5.1%', color: 'bg-slate-800' }
                  ].map((asset) => (
                    <div key={asset.name} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-background-dark/50 rounded-xl border border-slate-100 dark:border-border-dark hover:border-primary/50 transition-colors cursor-pointer group/item">
                      <div className="flex items-center gap-3">
                        <div className={`size-10 ${asset.color} rounded-full flex items-center justify-center text-white font-bold group-hover/item:scale-110 transition-transform`}>{asset.symbol}</div>
                        <div>
                          <p className="font-bold text-white">{asset.name}</p>
                          <p className="text-xs text-slate-500">{asset.desc}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-white">{asset.price}</p>
                        <p className="text-xs text-emerald-500 font-bold">{asset.change}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-slate-50 dark:bg-background-dark/30 border-t border-slate-200 dark:border-border-dark flex justify-between items-center opacity-40">
                <span className="text-xs text-slate-500">© 2024 Walrus Defi</span>
                <div className="flex gap-4">
                  <div className="size-4 bg-slate-700 rounded-sm" />
                  <div className="size-4 bg-slate-700 rounded-sm" />
                </div>
              </div>
            </div>

            <div className="mt-8 w-full max-w-4xl border-2 border-dashed border-slate-300 dark:border-border-dark rounded-xl p-8 flex flex-col items-center justify-center gap-3 text-slate-500 hover:border-primary/50 hover:text-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-4xl">add_circle</span>
              <p className="text-sm font-bold">Next: Generate a Governance Dashboard?</p>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center">
            <button
              onClick={onConvert}
              className="group flex items-center gap-3 bg-primary text-background-dark font-black px-8 py-4 rounded-full shadow-[0_20px_50px_rgba(51,177,255,0.3)] hover:scale-105 transition-all duration-300 active:scale-95"
            >
              <span className="material-symbols-outlined font-black">code</span>
              <span>CONVERT TO CODE</span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform font-black">arrow_forward</span>
            </button>
          </div>
        </section>
      </main>

      <div className="fixed bottom-4 right-4 flex flex-col gap-2">
        <div className="bg-background-dark/80 backdrop-blur-md border border-border-dark px-4 py-2 rounded-xl shadow-2xl flex items-center gap-3">
          <div className="flex gap-1">
            <span className="size-1.5 bg-primary rounded-full animate-pulse"></span>
            <span className="size-1.5 bg-primary rounded-full animate-pulse delay-75"></span>
            <span className="size-1.5 bg-primary rounded-full animate-pulse delay-150"></span>
          </div>
          <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Syncing Canvas</span>
        </div>
      </div>

      <style>{`
        .canvas-dot-grid {
          background-image: radial-gradient(#334155 1px, transparent 1px);
          background-size: 24px 24px;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default DesignPrototypeView;
