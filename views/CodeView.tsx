import React, { useState } from "react";

interface CodeViewProps {
  onBack: () => void;
  onDeploy: () => void;
}

const CodeView: React.FC<CodeViewProps> = ({ onBack, onDeploy }) => {
  const [activeMode, setActiveMode] = useState<"preview" | "code">("preview");
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">(
    "desktop",
  );
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isGitHubConnected, setIsGitHubConnected] = useState(false);

  const deviceWidths: Record<string, string> = {
    desktop: "w-full max-w-5xl",
    tablet: "w-[768px]",
    mobile: "w-[375px]",
  };

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background-dark flex flex-col overflow-hidden font-display animate-in fade-in duration-500 ${isFullscreen ? "p-0" : ""}`}
    >
      {/* Workspace Header */}
      <header className="flex h-16 items-center justify-between border-b border-border-dark bg-background-dark px-6 z-50">
        <div className="flex items-center gap-6">
          <div
            className="flex items-center gap-2 text-primary cursor-pointer"
            onClick={onBack}
          >
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-background-dark shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined font-bold">
                water_drop
              </span>
            </div>
            <h2 className="text-lg font-extrabold tracking-tight">ClickWal</h2>
          </div>
          <div className="h-6 w-[1px] bg-border-dark mx-2"></div>
          <nav className="hidden md:flex items-center gap-6">
            <button className="text-sm font-semibold text-primary">
              Workspace
            </button>
            <button className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">
              Deployments
            </button>
            <button className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">
              Storage
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20">
            <span className="size-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold tracking-wider">
              WALRUS DEVNET
            </span>
          </div>
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-blue-600 border border-white/20"></div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: AI Assistant & Controls */}
        <aside className="w-[380px] flex flex-col border-r border-border-dark bg-background-dark/50 backdrop-blur-xl shrink-0">
          <div className="p-5 border-b border-border-dark flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">AI Assistant</h2>
              <p className="text-xs text-slate-400">Powered by Walrus LLM</p>
            </div>
            <span className="material-symbols-outlined text-primary">
              auto_awesome
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-sm">
                  smart_toy
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                  ClickWal AI
                </p>
                <div className="text-sm leading-relaxed rounded-xl rounded-tl-none px-4 py-3 bg-surface-dark border border-border-dark text-slate-300">
                  I&apos;ve updated the deployment environment. You can now
                  toggle between <b>Preview</b> and <b>Code</b> modes.
                </div>
              </div>
            </div>

            <section className="space-y-4 pt-4 border-t border-border-dark">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                Build Config
              </h3>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">
                    Framework
                  </label>
                  <select className="w-full bg-surface-dark border border-border-dark rounded-lg px-3 py-2 text-xs font-bold text-white outline-none">
                    <option>Next.js 14</option>
                    <option>React (Vite)</option>
                    <option>Sui Move Dapp</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">
                    Output Dir
                  </label>
                  <input
                    className="w-full bg-surface-dark border border-border-dark rounded-lg px-3 py-2 text-xs font-mono text-white outline-none"
                    defaultValue=".next"
                  />
                </div>
              </div>
            </section>

            <section className="space-y-4 pt-4 border-t border-border-dark">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                Source Control
              </h3>
              {!isGitHubConnected ? (
                <button
                  onClick={() => setIsGitHubConnected(true)}
                  className="w-full flex items-center justify-center gap-3 py-3 border border-border-dark rounded-xl bg-white/5 hover:bg-white/10 transition-all text-xs font-bold text-white group"
                >
                  <img
                    src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
                    className="size-4 invert group-hover:scale-110 transition-transform"
                    alt="GitHub"
                  />
                  Connect GitHub
                </button>
              ) : (
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
                      className="size-4 invert"
                      alt="GitHub"
                    />
                    <span className="text-xs font-bold text-white truncate">
                      sui-foundation/hydra-market
                    </span>
                  </div>
                  <div className="text-[10px] text-primary font-black uppercase">
                    Synced: 0x4f...e3a1
                  </div>
                </div>
              )}
            </section>
          </div>

          <div className="p-4 border-t border-border-dark bg-background-dark/50">
            <div className="relative">
              <textarea
                className="w-full bg-surface-dark border border-border-dark rounded-xl py-3 pl-4 pr-12 text-sm focus:ring-primary focus:border-primary transition-all resize-none text-white placeholder:text-slate-600"
                placeholder="Ask AI to refine..."
                rows={2}
              />
              <button className="absolute bottom-3 right-3 p-1.5 bg-primary text-background-dark rounded-lg hover:opacity-90 transition-opacity">
                <span className="material-symbols-outlined text-base font-bold">
                  arrow_upward
                </span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Preview/Code Area */}
        <main className="flex-1 relative bg-slate-900 canvas-blueprint-grid flex flex-col overflow-hidden">
          {/* Workspace Controls */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-slate-900/80 backdrop-blur-md z-20">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 bg-slate-800/50 p-1 rounded-lg border border-white/5">
                <button
                  onClick={() => setActiveMode("preview")}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${activeMode === "preview" ? "bg-primary text-background-dark" : "text-slate-400 hover:text-white"}`}
                >
                  <span className="material-symbols-outlined text-sm">
                    visibility
                  </span>
                  Preview
                </button>
                <button
                  onClick={() => setActiveMode("code")}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${activeMode === "code" ? "bg-primary text-background-dark" : "text-slate-400 hover:text-white"}`}
                >
                  <span className="material-symbols-outlined text-sm">
                    code
                  </span>
                  Code
                </button>
              </div>
              <div className="h-4 w-[1px] bg-white/10"></div>
              <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">
                Next.js + Tailwind
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 bg-slate-800/50 p-1 rounded-lg border border-white/5">
                <button
                  onClick={() => setDevice("mobile")}
                  className={`p-1.5 rounded transition-colors ${device === "mobile" ? "text-primary" : "text-slate-400 hover:text-white"}`}
                >
                  <span className="material-symbols-outlined text-lg">
                    smartphone
                  </span>
                </button>
                <button
                  onClick={() => setDevice("tablet")}
                  className={`p-1.5 rounded transition-colors ${device === "tablet" ? "text-primary" : "text-slate-400 hover:text-white"}`}
                >
                  <span className="material-symbols-outlined text-lg">
                    tablet
                  </span>
                </button>
                <button
                  onClick={() => setDevice("desktop")}
                  className={`p-1.5 rounded transition-colors ${device === "desktop" ? "text-primary" : "text-slate-400 hover:text-white"}`}
                >
                  <span className="material-symbols-outlined text-lg">
                    desktop_windows
                  </span>
                </button>
              </div>
              <div className="h-4 w-[1px] bg-white/10"></div>
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className={`p-1.5 rounded hover:bg-white/10 transition-colors ${isFullscreen ? "text-primary" : "text-slate-400"}`}
              >
                <span className="material-symbols-outlined text-lg">
                  {isFullscreen ? "fullscreen_exit" : "fullscreen"}
                </span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-12 flex flex-col items-center custom-scrollbar">
            {activeMode === "preview" ? (
              <div
                className={`${deviceWidths[device]} bg-surface-dark border border-white/10 rounded-xl shadow-2xl overflow-hidden mb-12 transition-all duration-500`}
              >
                <div className="h-10 bg-slate-800 flex items-center px-4 gap-2 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="size-2.5 rounded-full bg-red-500/50"></div>
                    <div className="size-2.5 rounded-full bg-amber-500/50"></div>
                    <div className="size-2.5 rounded-full bg-emerald-500/50"></div>
                  </div>
                  <div className="mx-auto bg-slate-900 rounded-md px-4 py-1 flex items-center gap-2 min-w-[300px] justify-center">
                    <span className="material-symbols-outlined text-xs text-slate-500">
                      lock
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      deployment-test.clickwal.sui
                    </span>
                  </div>
                </div>

                {/* Mocked DApp Content */}
                <div className="min-h-[500px] bg-white text-slate-900 font-display">
                  <div className="px-8 py-4 border-b border-slate-100 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="size-8 bg-primary rounded flex items-center justify-center text-white">
                        <span className="material-symbols-outlined text-sm">
                          waves
                        </span>
                      </div>
                      <span className="font-extrabold text-slate-800">
                        WALRUS DEX
                      </span>
                    </div>
                    <div className="hidden sm:flex gap-8 text-sm font-semibold text-slate-600">
                      <span className="text-primary">Trade</span>
                      <span>Earn</span>
                      <span>Walrus Pool</span>
                    </div>
                    <button className="px-5 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-wider">
                      Connect Wallet
                    </button>
                  </div>
                  <div className="p-12 max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                      <div>
                        <h1 className="text-5xl font-extrabold leading-tight mb-6">
                          Permissionless Staking on Walrus.
                        </h1>
                        <p className="text-slate-500 mb-8 text-lg leading-relaxed">
                          Stake your SUI and receive liquid WAL tokens
                          instantly. Low fees, high security.
                        </p>
                        <div className="flex gap-4">
                          <button className="px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20">
                            Start Staking
                          </button>
                          <button className="px-8 py-3 border border-slate-200 rounded-xl font-bold text-slate-600">
                            Docs
                          </button>
                        </div>
                      </div>
                      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
                        <div className="flex justify-between mb-4">
                          <span className="font-bold text-slate-700 uppercase text-xs tracking-widest">
                            Staking Pool
                          </span>
                          <span className="text-emerald-500 font-bold">
                            12.4% APY
                          </span>
                        </div>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-lg border border-slate-100">
                            <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">
                              STAKE
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-xl font-bold">0.00</span>
                              <span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold">
                                SUI
                              </span>
                            </div>
                          </div>
                          <div className="p-3 bg-white rounded-lg border border-slate-100">
                            <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">
                              RECEIVE
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-xl font-bold">0.00</span>
                              <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold">
                                WAL
                              </span>
                            </div>
                          </div>
                        </div>
                        <button className="w-full mt-6 py-4 bg-slate-900 text-white rounded-xl font-bold shadow-lg shadow-black/10">
                          Swap & Stake
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full max-w-5xl h-[600px] bg-[#0d0f14] border border-white/10 rounded-xl shadow-2xl overflow-hidden flex flex-col font-mono text-sm mb-12">
                <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-[#161b22]">
                  <div className="flex gap-1.5 mr-4">
                    <div className="size-2.5 rounded-full bg-red-500/50"></div>
                    <div className="size-2.5 rounded-full bg-yellow-500/50"></div>
                    <div className="size-2.5 rounded-full bg-green-500/50"></div>
                  </div>
                  <span className="text-xs text-slate-400 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">
                      javascript
                    </span>
                    src/app/page.tsx
                  </span>
                </div>
                <div className="flex-1 p-8 text-slate-300 overflow-y-auto custom-scrollbar leading-relaxed">
                  <pre>
                    <code>{`import { WalrusClient } from '@walrus/sdk';
import { SuiClient } from '@mysten/sui.js/client';

export default async function Page() {
  const blobs = await WalrusClient.listBlobs({
    owner: '0x4f...e3a1',
    limit: 10
  });

  return (
    <main className="min-h-screen bg-slate-900 text-white p-24">
      <h1 className="text-6xl font-black">Hydra Market</h1>
      <div className="grid grid-cols-3 gap-8 mt-12">
        {blobs.map(blob => (
          <BlobCard key={blob.id} data={blob} />
        ))}
      </div>
    </main>
  );
}`}</code>
                  </pre>
                </div>
              </div>
            )}

            {/* Deployment Action Bar */}
            <div className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-between bg-slate-900/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl gap-6">
              <div className="flex flex-col text-center md:text-left">
                <span className="text-[10px] font-black text-slate-500 tracking-[0.2em] uppercase mb-1">
                  Finalize Project
                </span>
                <h3 className="text-lg font-bold text-white">
                  Production-Ready Build
                </h3>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => setIsGitHubConnected(true)}
                  className="flex items-center gap-3 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-all border border-white/5"
                >
                  <img
                    src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
                    className="size-5 invert"
                    alt="GitHub"
                  />
                  Deploy to GitHub
                </button>
                <button
                  onClick={onDeploy}
                  className="flex items-center gap-3 px-8 py-3 bg-primary text-background-dark rounded-xl font-black shadow-[0_10px_30px_-5px_rgba(51,177,255,0.4)] hover:scale-[1.02] transition-transform"
                >
                  <span className="material-symbols-outlined font-bold">
                    rocket_launch
                  </span>
                  Instant Deploy to Walrus
                </button>
              </div>
            </div>
          </div>

          {/* Floating Sync Status */}
          <div className="absolute bottom-6 right-6 z-30">
            <div className="bg-background-dark border border-border-dark px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="size-1.5 bg-primary rounded-full animate-pulse"></span>
                <span className="size-1.5 bg-primary rounded-full animate-pulse delay-75"></span>
                <span className="size-1.5 bg-primary rounded-full animate-pulse delay-150"></span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                  Live Sync
                </span>
                <span className="text-[11px] font-bold text-primary">
                  Sui Devnet Connected
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        .canvas-blueprint-grid {
          background-image: 
            linear-gradient(to right, rgba(51, 177, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(51, 177, 255, 0.05) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
    </div>
  );
};

export default CodeView;
