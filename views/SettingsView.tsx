import React from "react";

const SettingsView: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Settings Overview - Tour Target */}
      <div id="settings-overview" className="mb-8">
        <nav className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-2">
          <button className="hover:text-primary transition-colors">Home</button>
          <span className="material-symbols-outlined text-xs">
            chevron_right
          </span>
          <span className="text-slate-100">Settings</span>
        </nav>
        <h2 className="text-3xl font-black tracking-tight text-white">
          Account & System Settings
        </h2>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Settings Sidebar */}
        <aside className="col-span-12 lg:col-span-3 xl:col-span-2">
          <nav className="flex flex-col gap-1">
            <button className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-primary/10 text-primary font-bold transition-all w-full text-left">
              <span className="material-symbols-outlined text-xl">person</span>
              <span className="text-sm">General</span>
            </button>
            <button className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:bg-white/5 transition-all font-semibold w-full text-left">
              <span className="material-symbols-outlined text-xl text-primary">
                account_balance_wallet
              </span>
              <span className="text-sm">Wallet</span>
            </button>
            <button
              id="api-keys-section"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:bg-white/5 transition-all font-semibold w-full text-left"
            >
              <span className="material-symbols-outlined text-xl">key</span>
              <span className="text-sm">API Keys</span>
            </button>
            <button className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:bg-white/5 transition-all font-semibold w-full text-left">
              <span className="material-symbols-outlined text-xl">
                notifications
              </span>
              <span className="text-sm">Notifications</span>
            </button>
            <div className="my-4 border-t border-border-dark"></div>
            <button
              id="cli-status-panel"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:bg-white/5 transition-all font-semibold w-full text-left"
            >
              <span className="material-symbols-outlined text-xl text-[#4CA2FF]">
                cloud_done
              </span>
              <span className="text-sm">Walrus Nodes</span>
            </button>
          </nav>
        </aside>

        {/* Settings Content */}
        <div className="col-span-12 lg:col-span-9 xl:col-span-10 space-y-8">
          {/* Profile Section */}
          <section className="bg-card-dark border border-border-dark rounded-xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-border-dark bg-white/5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Profile Settings
              </h3>
            </div>
            <div className="p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                <div className="relative group shrink-0">
                  <div className="size-24 rounded-2xl bg-slate-800 border-2 border-border-dark overflow-hidden transition-all group-hover:border-primary">
                    <img
                      alt="Avatar"
                      className="w-full h-full object-cover"
                      src="https://picsum.photos/seed/felix/128/128"
                    />
                  </div>
                  <button className="absolute -bottom-2 -right-2 size-8 bg-primary text-background-dark rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-sm font-bold">
                      edit
                    </span>
                  </button>
                </div>
                <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase">
                      Display Name
                    </label>
                    <input
                      className="w-full bg-background-dark border-border-dark rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary text-white"
                      type="text"
                      defaultValue="Felix Designer"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase">
                      Email Address
                    </label>
                    <input
                      className="w-full bg-background-dark border-border-dark rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary text-white"
                      type="email"
                      defaultValue="felix@clickwal.dev"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Wallet Section - Tour Target */}
          <section
            id="wallet-connection-section"
            className="bg-card-dark border border-border-dark rounded-xl overflow-hidden shadow-sm"
          >
            <div className="px-6 py-4 border-b border-border-dark bg-white/5 flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Sui Wallet
              </h3>
              <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#4CA2FF]/10 text-[#4CA2FF] border border-[#4CA2FF]/20">
                TESTNET
              </span>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase">
                      Connected Address
                    </label>
                    <div className="flex items-center gap-2 bg-background-dark border border-border-dark rounded-lg px-4 py-2.5">
                      <code className="text-xs font-mono text-primary truncate flex-1">
                        0x42f0...8811aac
                      </code>
                      <button className="text-slate-500 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-sm">
                          content_copy
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="flex-1 px-4 py-2 bg-border-dark hover:bg-slate-700 rounded-lg text-xs font-bold transition-all text-white">
                      Disconnect
                    </button>
                    <button className="flex-1 px-4 py-2 bg-primary text-background-dark hover:opacity-90 rounded-lg text-xs font-bold transition-all shadow-lg shadow-primary/10">
                      Switch Wallet
                    </button>
                  </div>
                </div>
                <div className="bg-background-dark border border-border-dark rounded-xl p-5 flex flex-col justify-center relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                    <span className="material-symbols-outlined text-6xl">
                      account_balance_wallet
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-500 uppercase mb-1">
                    Available Balance
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-white">
                      124.50
                    </span>
                    <span className="text-lg font-bold text-primary">SUI</span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded">
                      Active Staking
                    </span>
                    <span className="px-2 py-0.5 bg-border-dark text-slate-500 text-[10px] font-bold rounded">
                      No Gas Warnings
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Preferences Section - Tour Target */}
          <section
            id="system-preferences-panel"
            className="bg-card-dark border border-border-dark rounded-xl overflow-hidden shadow-sm"
          >
            <div className="px-6 py-4 border-b border-border-dark bg-white/5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                System Preferences
              </h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">
                    Automatic Deployment
                  </p>
                  <p className="text-xs text-slate-500">
                    Trigger new builds on every push to main branch
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    defaultChecked
                    className="sr-only peer"
                    type="checkbox"
                  />
                  <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="pt-6 border-t border-border-dark flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">
                    Walrus Storage Optimization
                  </p>
                  <p className="text-xs text-slate-500">
                    Enable AI-powered chunking for large assets
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    defaultChecked
                    className="sr-only peer"
                    type="checkbox"
                  />
                  <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </section>

          {/* Danger Zone */}
          <section className="border border-red-500/20 rounded-xl overflow-hidden bg-red-500/5 shadow-sm">
            <div className="px-6 py-4 border-b border-red-500/20 bg-red-500/10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-red-500 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">
                  warning
                </span>
                Danger Zone
              </h3>
            </div>
            <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-white">Delete Account</p>
                <p className="text-xs text-slate-500 max-w-md">
                  Permanently delete your profile and all associated Walrus
                  storage blobs. This action is irreversible and will remove all
                  your projects from the decentralized network.
                </p>
              </div>
              <button className="px-6 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/30 rounded-lg text-xs font-bold transition-all shrink-0">
                Delete Profile
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
