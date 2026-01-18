import React from "react";
import TourProgress from "./TourProgress";

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  compact?: boolean;
  showSearch?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  compact = false,
  showSearch = true,
}) => {
  return (
    <header
      className={`sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-border-dark px-6 md:px-10 ${compact ? "py-2" : "py-3"}`}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-10">
          <div
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => onNavigate("dashboard")}
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden">
              <img
                src="/assets/images/walrus-logo.png"
                alt="Walrus Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight">ClickWal</h1>
          </div>

          {!compact && (
            <nav className="hidden lg:flex items-center gap-7">
              <button
                onClick={() => onNavigate("dashboard")}
                className={`text-sm font-semibold transition-colors ${currentView === "dashboard" ? "text-primary" : "text-slate-400 hover:text-primary"}`}
              >
                Dashboard
              </button>
              <button
                onClick={() => onNavigate("ai")}
                className={`text-sm font-semibold transition-colors ${currentView === "ai" || currentView === "design-prototype" ? "text-primary" : "text-slate-400 hover:text-primary"}`}
              >
                AI Hub
              </button>
              <button
                onClick={() => onNavigate("projects")}
                className={`text-sm font-semibold transition-colors ${currentView === "projects" ? "text-primary" : "text-slate-400 hover:text-primary"}`}
              >
                Projects
              </button>
              <button
                onClick={() => onNavigate("deployments")}
                className={`text-sm font-semibold transition-colors ${currentView === "deployments" ? "text-primary" : "text-slate-400 hover:text-primary"}`}
              >
                Deployments
              </button>
              <button className="text-slate-400 hover:text-primary transition-colors text-sm font-medium">
                Storage
              </button>
              <button
                onClick={() => onNavigate("settings")}
                className={`text-sm font-semibold transition-colors ${currentView === "settings" ? "text-primary" : "text-slate-400 hover:text-primary"}`}
              >
                Settings
              </button>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-4">
          {showSearch && (
            <div className="hidden sm:flex items-center bg-surface-dark border border-border-dark rounded-lg px-3 py-1.5 w-64 group focus-within:border-primary transition-colors">
              <span className="material-symbols-outlined text-slate-400 text-lg">
                search
              </span>
              <input
                className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-500 text-slate-100"
                placeholder="Search projects..."
                type="text"
              />
            </div>
          )}

          {/* Tour Progress */}
          <TourProgress currentView={currentView} onNavigate={onNavigate} />

          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:bg-surface-dark rounded-lg transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
          <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/40 overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all">
            <img
              alt="Avatar"
              className="w-full h-full object-cover"
              src="https://picsum.photos/seed/dev/64/64"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
