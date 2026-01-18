import React from "react";
import { STATS } from "../constants.tsx";

const Sidebar: React.FC<{
  id?: string;
  onNavigate?: (view: string) => void;
}> = ({ id, onNavigate }) => {
  return (
    <div id={id} className="lg:col-span-4 flex flex-col gap-8">
      {/* Quick Stats Grid */}
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">
          Quick Stats
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-surface-dark border border-border-dark p-4 rounded-xl aspect-square flex flex-col justify-between"
            >
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider leading-tight">
                {stat.label}
              </p>
              <div className="flex flex-col">
                <p className="text-2xl font-bold mb-1">{stat.value}</p>
                {stat.progress !== undefined && (
                  <div className="w-full bg-border-dark h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full transition-all duration-500"
                      style={{ width: `${stat.progress}%` }}
                    ></div>
                  </div>
                )}
                {stat.subtext && (
                  <p
                    className={`text-[10px] mt-1 ${stat.subtext.includes("Premium") ? "text-primary" : "text-slate-500"}`}
                  >
                    {stat.subtext}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Callout */}
      <div className="mt-auto p-6 bg-primary/10 border border-primary/20 rounded-xl relative group overflow-hidden">
        <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <span className="material-symbols-outlined text-8xl">
            rocket_launch
          </span>
        </div>
        <div className="flex items-start gap-3 relative z-10">
          <span className="material-symbols-outlined text-primary">
            rocket_launch
          </span>
          <div>
            <p className="text-sm font-bold mb-1 text-primary">
              Ready to scale?
            </p>
            <p className="text-xs text-slate-400">
              Upgrade to Pro for unlimited storage blobs and priority AI access.
            </p>
            <button
              onClick={() => onNavigate?.("pricing")}
              className="mt-4 bg-primary text-background-dark text-xs font-bold px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors w-full shadow-lg shadow-primary/10"
            >
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
