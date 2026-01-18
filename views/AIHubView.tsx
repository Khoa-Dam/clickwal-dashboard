import React from "react";

const AIHubView: React.FC<{ onNavigate: (view: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-700">
      {/* Sidebar Nav */}
      <aside className="w-full lg:w-64 space-y-8 flex flex-col shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">
              Network
            </h3>
          </div>
          <p className="text-lg font-medium">Walrus Mainnet</p>
        </div>

        <nav className="space-y-2">
          <button className="flex w-full items-center gap-3 px-4 py-3 rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">bolt</span>
            <span className="font-medium">AI Hub</span>
          </button>
          <button
            onClick={() => onNavigate("projects")}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-xl hover:bg-border-dark transition-colors text-slate-400"
          >
            <span className="material-symbols-outlined">folder_open</span>
            <span className="font-medium">History</span>
          </button>
        </nav>

        <div className="mt-auto p-4 bg-primary/5 rounded-2xl border border-primary/10">
          <p className="text-xs text-slate-400 mb-2">Storage Usage</p>
          <div className="w-full bg-border-dark h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-1/3"></div>
          </div>
          <p className="text-xs mt-2 font-medium">1.2 GB / 5 GB</p>
        </div>
      </aside>

      {/* Main generative area - Tour Target */}
      <div
        id="ai-hub-welcome"
        className="flex-1 bento-grid-bg rounded-3xl p-4 md:p-8 lg:p-12 border border-border-dark min-h-[800px]"
      >
        <div className="max-w-4xl mx-auto">
          {/* AI Chat Interface - Tour Target */}
          <div
            id="ai-chat-interface"
            className="mb-12 text-center md:text-left"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              What would you like to build today?
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl">
              From concept to high-performance Sui deployment in minutes. Choose
              your pathway.
            </p>
          </div>

          {/* Action Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Design Prototype Tool - Tour Target */}
            <div
              id="design-prototype-tool"
              onClick={() => onNavigate("design-prototype")}
              className="group relative bg-card-dark border border-border-dark rounded-3xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer glow-hover"
            >
              <div className="p-8 pb-0">
                <div className="size-12 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">
                    draw
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  Design & Prototype
                </h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Visual design generation using AI for Figma-like canvas.
                  Perfect for rapid UI experimentation.
                </p>
                <div className="flex gap-2 mb-8">
                  <span className="px-3 py-1 bg-border-dark rounded-full text-[10px] font-semibold uppercase tracking-wider">
                    Canvas 2.0
                  </span>
                  <span className="px-3 py-1 bg-border-dark rounded-full text-[10px] font-semibold uppercase tracking-wider">
                    Vector Engine
                  </span>
                </div>
              </div>
              <div className="bg-border-dark/30 h-40 m-4 rounded-2xl relative overflow-hidden flex items-end justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-card-dark to-transparent z-10"></div>
                <div className="grid grid-cols-3 gap-2 w-full px-6 opacity-40 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-2 duration-500">
                  <div className="h-32 bg-slate-700 rounded-t-xl border-x border-t border-slate-600"></div>
                  <div className="h-40 bg-primary/40 rounded-t-xl border-x border-t border-primary/50"></div>
                  <div className="h-28 bg-slate-700 rounded-t-xl border-x border-t border-slate-600"></div>
                </div>
              </div>
            </div>

            {/* Code Generation Panel - Tour Target */}
            <div
              id="code-generation-panel"
              onClick={() => onNavigate("code-view")}
              className="group relative bg-card-dark border border-border-dark rounded-3xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer glow-hover"
            >
              <div className="p-8 pb-0">
                <div className="size-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">
                    rocket_launch
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  Instant Deploy
                </h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  One-click build from prompt/repo to live Walrus site. High
                  performance, zero-config deployment.
                </p>
                <div className="flex gap-2 mb-8">
                  <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-[10px] font-semibold uppercase tracking-wider">
                    Walrus Native
                  </span>
                  <span className="px-3 py-1 bg-border-dark rounded-full text-[10px] font-semibold uppercase tracking-wider">
                    Sui SDK
                  </span>
                </div>
              </div>
              <div className="bg-[#05070a] h-40 m-4 rounded-2xl border border-border-dark p-6 relative group-hover:bg-[#0a0e14] transition-colors">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="size-2 rounded-full bg-primary"></div>
                    <div className="h-1.5 w-32 bg-slate-800 rounded"></div>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded"></div>
                  <div className="h-1.5 w-2/3 bg-slate-800 rounded"></div>
                  <div className="h-1.5 w-4/5 bg-primary/20 rounded"></div>
                  <div className="h-1.5 w-full bg-slate-800 rounded"></div>
                </div>
                <div className="absolute bottom-4 right-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                  DEPLOYING...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - AI Optimization Suggestions - Tour Target */}
      <aside
        id="ai-optimization-suggestions"
        className="w-full lg:w-80 space-y-10 shrink-0"
      >
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">
              AI Templates
            </h3>
            <button className="text-primary text-xs font-bold hover:underline">
              View All
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {["NFT Gallery", "DeFi Hub", "Social Feed", "Bridge UI"].map(
              (name, i) => (
                <div
                  key={name}
                  className="relative aspect-video bg-card-dark border border-border-dark rounded-xl overflow-hidden hover:scale-105 transition-transform cursor-pointer group"
                >
                  <div
                    className="w-full h-full bg-cover bg-center opacity-40 group-hover:opacity-100"
                    style={{
                      backgroundImage: `url("https://picsum.photos/seed/temp${i}/200/120")`,
                    }}
                  ></div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-[10px] font-bold bg-black/60 backdrop-blur-sm p-1 rounded inline-block text-white">
                      {name}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {[
              {
                title: "Portfolio Site",
                icon: "language",
                color: "bg-primary/10 text-primary",
                time: "2h ago",
              },
              {
                title: "DEX Interface v2",
                icon: "palette",
                color: "bg-emerald-500/10 text-emerald-500",
                time: "5h ago",
              },
              {
                title: "Sui Token Factory",
                icon: "token",
                color: "bg-slate-800 text-slate-400",
                time: "1d ago",
              },
            ].map((act) => (
              <div
                key={act.title}
                className="flex gap-4 items-start p-3 rounded-xl hover:bg-card-dark transition-colors cursor-pointer border border-transparent hover:border-border-dark"
              >
                <div
                  className={`size-10 rounded-lg flex-shrink-0 flex items-center justify-center ${act.color}`}
                >
                  <span className="material-symbols-outlined text-xl">
                    {act.icon}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate text-white">
                    {act.title}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1 uppercase font-bold tracking-wider">
                    <span className="material-symbols-outlined text-[12px]">
                      schedule
                    </span>
                    {act.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="p-6 bg-gradient-to-br from-primary/20 to-blue-900/20 rounded-3xl border border-primary/20 relative overflow-hidden group">
          <div className="relative z-10">
            <h4 className="text-sm font-bold mb-2 text-white">
              Walrus Pro Explorer
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Get deeper insights into your blob storage and data availability.
            </p>
            <button className="w-full py-2 bg-primary hover:bg-primary/90 text-white text-xs font-bold rounded-xl transition-colors">
              Upgrade Account
            </button>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-9xl">
              analytics
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default AIHubView;
