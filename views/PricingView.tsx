import React from "react";

const PricingView: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-20 animate-in fade-in duration-700">
      {/* Pricing Overview - Tour Target */}
      <div id="pricing-overview" className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
          Choose Your Building Speed
        </h1>
        <p className="text-xl text-slate-400 mb-2">
          Join thousands of creators building smarter and faster.
        </p>
        <p className="text-lg text-slate-400">
          No credit card required for free tier.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl w-full px-4">
        {/* FREE Plan - Tour Target */}
        <div
          id="free-tier-features"
          className="bg-surface-dark border border-border-dark rounded-2xl p-8 flex flex-col"
        >
          <h3 className="text-2xl font-bold mb-2">FREE</h3>
          <p className="text-slate-400 mb-6">
            Start free. Build your first idea.
          </p>

          <div className="mb-6">
            <span className="text-5xl font-bold">$0</span>
            <span className="text-slate-400">/mo</span>
          </div>
          <p className="text-sm text-slate-500 mb-8">No credit card required</p>

          <div className="bg-border-dark/30 rounded-xl p-4 mb-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-sm">
                token
              </span>
            </div>
            <span className="font-semibold">10M Tokens</span>
          </div>

          <div className="space-y-3 mb-8 flex-grow">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-slate-400 text-lg">
                check_circle
              </span>
              <span className="text-sm">5 prompts for life cycle</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-slate-400 text-lg">
                check_circle
              </span>
              <span className="text-sm">1 Figma import for life cycle</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-slate-400 text-lg">
                check_circle
              </span>
              <span className="text-sm">
                Connect to GitHub{" "}
                <span className="text-slate-500">(Limited Use)</span>
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-slate-400 text-lg">
                check_circle
              </span>
              <span className="text-sm">
                Connect to Figma{" "}
                <span className="text-slate-500">(Limited Use)</span>
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-slate-400 text-lg">
                check_circle
              </span>
              <span className="text-sm">
                Connect to Supabase{" "}
                <span className="text-slate-500">(Limited Use)</span>
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-slate-400 text-lg">
                check_circle
              </span>
              <span className="text-sm">Community support</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-red-500 text-lg">
                cancel
              </span>
              <span className="text-sm text-slate-500">Import/Export Chat</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-red-500 text-lg">
                cancel
              </span>
              <span className="text-sm text-slate-500">Custom domains</span>
            </div>
          </div>

          <button className="w-full py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/10 transition-colors">
            SIGN UP
          </button>
        </div>

        {/* PRO Plan - Tour Target */}
        <div
          id="pro-features-list"
          className="bg-gradient-to-br from-primary/20 to-blue-900/20 border-2 border-primary rounded-2xl p-8 flex flex-col relative overflow-hidden transform scale-105 shadow-2xl shadow-primary/20"
        >
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute -left-20 -bottom-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">PRO</h3>
            <p className="text-slate-300 mb-6">Build faster. Go unlimited.</p>

            <div className="mb-6">
              <span className="text-5xl font-bold">$20</span>
              <span className="text-slate-400">/mo</span>
            </div>

            <div className="bg-card-dark/50 backdrop-blur rounded-xl p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-sm">
                    token
                  </span>
                </div>
                <span className="font-semibold">10M Tokens</span>
              </div>
              <span className="material-symbols-outlined text-slate-400">
                expand_more
              </span>
            </div>

            <div className="space-y-3 mb-8 flex-grow">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-400 text-lg">
                  check_circle
                </span>
                <span className="text-sm font-semibold">Unlimited prompts</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-400 text-lg">
                  check_circle
                </span>
                <span className="text-sm font-semibold">
                  Unlimited Figma imports
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-400 text-lg">
                  check_circle
                </span>
                <span className="text-sm font-semibold">
                  GitHub (full sync)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-400 text-lg">
                  check_circle
                </span>
                <span className="text-sm font-semibold">
                  Supabase (full integration)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-400 text-lg">
                  check_circle
                </span>
                <span className="text-sm font-semibold">Priority support</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-400 text-lg">
                  check_circle
                </span>
                <span className="text-sm font-semibold">
                  Import/Export Chat
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-emerald-400 text-lg">
                  check_circle
                </span>
                <span className="text-sm font-semibold">
                  Publish with a custom domain
                </span>
              </div>
            </div>

            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-emerald-500 text-white font-bold hover:shadow-lg hover:shadow-primary/50 transition-all">
              SIGN UP
            </button>
          </div>
        </div>

        {/* TEAM Plan - Tour Target */}
        <div
          id="enterprise-solutions"
          className="bg-surface-dark border border-border-dark rounded-2xl p-8 flex flex-col"
        >
          <h3 className="text-2xl font-bold mb-2">TEAM</h3>
          <p className="text-slate-400 mb-6">Build together. Scale faster.</p>

          <div className="mb-6">
            <span className="text-5xl font-bold">$30</span>
            <span className="text-slate-400">/mo</span>
          </div>

          <div className="bg-border-dark/30 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-sm">
                  token
                </span>
              </div>
              <span className="font-semibold">10M Tokens</span>
            </div>
            <span className="material-symbols-outlined text-slate-400">
              expand_more
            </span>
          </div>

          <div className="mb-6">
            <div className="flex items-start gap-3 mb-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="text-sm font-semibold">Everything from Pro</span>
            </div>
            <div className="border-t border-primary/20 pt-3 mb-3">
              <p className="text-xs text-primary font-bold uppercase tracking-wider mb-3">
                PLUS THESE EXCLUSIVE FEATURES
              </p>
            </div>
          </div>

          <div className="space-y-3 mb-8 flex-grow">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="text-sm">Centralized billing</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="text-sm">Team collaboration tools</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="text-sm">Role-based permissions</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="text-sm">Shared projects & templates</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="text-sm">Advanced analytics</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="text-sm">SSO authentication</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-lg">
                check_circle
              </span>
              <span className="text-sm">Dedicated account manager</span>
            </div>
          </div>

          <button className="w-full py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/10 transition-colors">
            SIGN UP
          </button>
        </div>
      </div>

      {/* Cost Calculator - Tour Target */}
      <div id="cost-calculator" className="mt-16 max-w-4xl w-full px-4">
        <div className="bg-surface-dark border border-border-dark rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary text-3xl">
              calculate
            </span>
            <div>
              <h3 className="text-2xl font-bold">Cost Calculator</h3>
              <p className="text-slate-400 text-sm">
                Estimate your monthly costs based on usage
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500">
                Storage (GB)
              </label>
              <input
                type="number"
                defaultValue="10"
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2 text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500">
                Deployments/mo
              </label>
              <input
                type="number"
                defaultValue="50"
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2 text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500">
                Team Members
              </label>
              <input
                type="number"
                defaultValue="1"
                className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2 text-white"
              />
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-border-dark flex items-center justify-between">
            <span className="text-slate-400">Estimated Monthly Cost:</span>
            <span className="text-3xl font-bold text-primary">$20.00</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingView;
