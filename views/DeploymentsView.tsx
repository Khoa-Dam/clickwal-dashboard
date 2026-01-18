import React from "react";

const DeploymentsView: React.FC = () => {
  return (
    <div className="max-w-[1440px] mx-auto animate-in fade-in duration-500">
      {/* Deployments Overview - Tour Target */}
      <div id="deployments-overview" className="mb-8">
        <nav className="flex items-center gap-2 mb-4 text-sm font-medium">
          <a
            className="text-slate-500 dark:text-[#8faccc] hover:text-primary transition-colors"
            href="#"
          >
            Deployments
          </a>
          <span className="text-slate-400 dark:text-[#8faccc] material-symbols-outlined text-xs">
            chevron_right
          </span>
          <span className="text-slate-900 dark:text-white">walrus-site-v2</span>
          <span className="ml-3 px-2 py-0.5 rounded bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider border border-green-500/20">
            Active
          </span>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              walrus-site-v2
            </h1>
            <p className="text-slate-500 dark:text-[#8faccc] flex items-center gap-2">
              <span className="material-symbols-outlined text-sm text-primary">
                cloud_done
              </span>
              Last deployed 14 minutes ago via CLI
            </p>
          </div>
          {/* Deployment Actions - Tour Target */}
          <div id="deployment-actions" className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-200 dark:bg-[#223549] hover:bg-slate-300 dark:hover:bg-[#304c69] text-slate-900 dark:text-white text-sm font-bold rounded-lg transition-all">
              <span className="material-symbols-outlined text-lg">explore</span>
              <span>View on Explorer</span>
            </button>
            <button className="p-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-all border border-red-500/20">
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Terminal Section - Deployment Logs Panel - Tour Target */}
        <div
          id="deployment-logs-panel"
          className="lg:col-span-8 flex flex-col min-h-[600px] bg-terminal-bg rounded-xl border border-slate-200 dark:border-[#223549] overflow-hidden terminal-glow"
        >
          {/* Status Filters - Tour Target */}
          <div
            id="deployment-status-filters"
            className="flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-[#1a1c23] border-b border-slate-200 dark:border-[#223549]"
          >
            <div className="flex items-center gap-4">
              <div className="flex gap-1.5">
                <div className="size-3 rounded-full bg-red-500/50"></div>
                <div className="size-3 rounded-full bg-yellow-500/50"></div>
                <div className="size-3 rounded-full bg-green-500/50"></div>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                build-logs-v2.sh
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-sm">
                  content_copy
                </span>
                Copy
              </button>
              <button className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-sm">
                  vertical_align_bottom
                </span>
                Bottom
              </button>
            </div>
          </div>

          <div className="px-6 py-4 bg-primary/5 border-b border-primary/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-primary text-xs font-bold tracking-wider uppercase">
                Uploading Blobs to Walrus
              </span>
              <span className="text-primary font-mono text-xs">88%</span>
            </div>
            <div className="h-1 w-full bg-primary/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-1000"
                style={{ width: "88%" }}
              ></div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 font-mono text-sm leading-relaxed custom-scrollbar text-slate-400">
            <div className="space-y-1">
              <div className="flex gap-4">
                <span className="text-slate-600 dark:text-slate-700 w-8 select-none text-right">
                  1
                </span>
                <p>
                  <span className="text-primary">[14:20:01]</span> Fetching
                  Walrus environment configuration...
                </p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 dark:text-slate-700 w-8 select-none text-right">
                  2
                </span>
                <p>
                  <span className="text-primary">[14:20:02]</span> Found
                  existing Sui environment:{" "}
                  <span className="text-yellow-500">mainnet</span>
                </p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 dark:text-slate-700 w-8 select-none text-right">
                  3
                </span>
                <p>
                  <span className="text-primary">[14:20:05]</span> Initializing
                  build process for site content...
                </p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 dark:text-slate-700 w-8 select-none text-right">
                  4
                </span>
                <p className="text-green-400 font-bold">
                  SUCCESS: Build completed in 4.2s
                </p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 dark:text-slate-700 w-8 select-none text-right">
                  5
                </span>
                <p>
                  <span className="text-primary">[14:20:10]</span> Hashing 142
                  blobs for Walrus storage...
                </p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 dark:text-slate-700 w-8 select-none text-right">
                  6
                </span>
                <p>
                  <span className="text-primary">[14:20:12]</span> Chunk 1/4 (32
                  blobs) uploaded successfully.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 dark:text-slate-700 w-8 select-none text-right">
                  7
                </span>
                <p>
                  <span className="text-primary">[14:20:15]</span> Chunk 2/4 (48
                  blobs) uploaded successfully.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 dark:text-slate-700 w-8 select-none text-right">
                  8
                </span>
                <p>
                  <span className="text-primary">[14:20:18]</span> Chunk 3/4 (36
                  blobs) uploaded successfully.
                </p>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600 dark:text-slate-700 w-8 select-none text-right">
                  9
                </span>
                <p className="text-primary flex items-center gap-2">
                  <span className="animate-pulse">_</span> Uploading remaining
                  blobs...
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info Section - Preview Links - Tour Target */}
        <div id="preview-links-section" className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-[#304c69] overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-[#304c69] flex justify-between items-center bg-slate-50 dark:bg-slate-800/20">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <span className="material-symbols-outlined text-primary">
                  database
                </span>
                Walrus Metadata
              </h3>
              <span className="material-symbols-outlined text-slate-400 cursor-help text-lg">
                info
              </span>
            </div>
            <div className="p-5 space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                  Blob ID
                </label>
                <div className="flex items-center gap-2 p-2.5 bg-slate-100 dark:bg-[#1a2b3d] rounded-lg border border-slate-200 dark:border-[#304c69] group">
                  <code className="text-xs text-slate-600 dark:text-primary truncate flex-1 font-mono">
                    walrus_blob_0x4f...e3a1
                  </code>
                  <button className="text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-sm">
                      content_copy
                    </span>
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                  Object ID
                </label>
                <div className="flex items-center gap-2 p-2.5 bg-slate-100 dark:bg-[#1a2b3d] rounded-lg border border-slate-200 dark:border-[#304c69] group">
                  <code className="text-xs text-slate-600 dark:text-primary truncate flex-1 font-mono">
                    0x7d92...c91a
                  </code>
                  <button className="text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-sm">
                      content_copy
                    </span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-50 dark:bg-[#1a2b3d]/50 p-3 rounded-lg">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wide">
                    Epochs
                  </p>
                  <p className="text-lg font-black text-slate-900 dark:text-white">
                    120{" "}
                    <span className="text-xs font-normal text-slate-500">
                      Rem.
                    </span>
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-[#1a2b3d]/50 p-3 rounded-lg">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wide">
                    Storage
                  </p>
                  <p className="text-lg font-black text-slate-900 dark:text-white">
                    14.2{" "}
                    <span className="text-xs font-normal text-slate-500">
                      MB
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-[#304c69] overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-[#304c69] flex justify-between items-center bg-slate-50 dark:bg-slate-800/20">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <span className="material-symbols-outlined text-primary">
                  language
                </span>
                SuiNS Domain
              </h3>
            </div>
            <div className="p-5 space-y-4">
              <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  Copy your{" "}
                  <span className="font-bold text-primary">Object ID</span>{" "}
                  below and go to <span className="font-medium">suins.io</span>{" "}
                  to finalize the link.
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                  Walrus Object ID
                </label>
                <div className="flex items-center gap-2 p-2.5 bg-slate-100 dark:bg-[#1a2b3d] rounded-lg border border-slate-200 dark:border-[#304c69] group">
                  <code className="text-xs text-slate-600 dark:text-primary truncate flex-1 font-mono">
                    0x7d92...c91a
                  </code>
                  <button className="text-slate-400 hover:text-primary flex items-center gap-1 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded shadow-sm">
                    <span className="material-symbols-outlined text-xs">
                      content_copy
                    </span>
                    <span className="text-[10px] font-bold">COPY</span>
                  </button>
                </div>
              </div>
              <a
                className="w-full py-2.5 bg-primary hover:bg-primary/90 text-white text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                href="https://suins.io"
                target="_blank"
              >
                <span>Manage on SuiNS.io</span>
                <span className="material-symbols-outlined text-lg">
                  open_in_new
                </span>
              </a>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-[#304c69] flex flex-col items-center gap-4">
            <div className="relative w-full aspect-video bg-primary/10 rounded-lg overflow-hidden flex items-center justify-center">
              <img
                alt="Deployment site preview"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                src="https://picsum.photos/seed/deploy/640/360"
              />
              <div className="z-10 bg-black/40 backdrop-blur-sm p-3 rounded-full text-white cursor-pointer hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">
                  open_in_new
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Network Health
              </p>
              <div className="flex gap-1">
                <div className="w-1.5 h-3 bg-green-500 rounded-full"></div>
                <div className="w-1.5 h-3 bg-green-500 rounded-full"></div>
                <div className="w-1.5 h-3 bg-green-500 rounded-full"></div>
                <div className="w-1.5 h-3 bg-green-500/30 rounded-full"></div>
                <div className="w-1.5 h-3 bg-green-500/30 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeploymentsView;
