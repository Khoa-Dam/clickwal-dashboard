import React from "react";
import { tourUtils } from "../AppTour";

// Define the tour keys type
type TourKey =
  | "dashboard"
  | "projects"
  | "create-project"
  | "deployments"
  | "ai"
  | "settings"
  | "pricing";

interface TourManagerProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const TourManager: React.FC<TourManagerProps> = ({
  currentView,
  onNavigate,
}) => {
  const tourStatus = tourUtils.getTourStatus();

  const tourPages = [
    {
      key: "dashboard",
      name: "Dashboard",
      icon: "📊",
      description: "Overview and network status",
    },
    {
      key: "projects",
      name: "Projects",
      icon: "📁",
      description: "Project management hub",
    },
    {
      key: "create-project",
      name: "Create Project",
      icon: "➕",
      description: "Project creation wizard",
    },
    {
      key: "deployments",
      name: "Deployments",
      icon: "🚀",
      description: "Deployment monitoring",
    },
    {
      key: "ai",
      name: "AI Hub",
      icon: "🤖",
      description: "AI-powered development",
    },
    {
      key: "settings",
      name: "Settings",
      icon: "⚙️",
      description: "Platform configuration",
    },
    {
      key: "pricing",
      name: "Pricing",
      icon: "💰",
      description: "Plans and billing",
    },
  ];

  const handleResetTour = (tourKey: string) => {
    tourUtils.resetTour(tourKey as TourKey);
    // Force refresh to update status
    window.location.reload();
  };

  const handleStartTour = (tourKey: string) => {
    // Reset tour and navigate to page
    tourUtils.resetTour(tourKey as TourKey);
    onNavigate(tourKey);
  };

  const completedCount = Object.values(tourStatus).filter(Boolean).length;
  const totalCount = tourPages.length;
  const completionPercentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      {/* Tour Progress Overview */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">Tour Progress</h3>
          <div className="flex items-center gap-2">
            <div className="text-2xl font-black text-primary">
              {completionPercentage}%
            </div>
            <div className="text-sm text-slate-400">Complete</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/10 rounded-full h-3 mb-4">
          <div
            className="bg-gradient-to-r from-primary to-blue-400 h-3 rounded-full transition-all duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>

        <div className="flex justify-between text-sm text-slate-400">
          <span>
            {completedCount} of {totalCount} tours completed
          </span>
          <button
            onClick={() => tourUtils.resetAllTours()}
            className="text-primary hover:text-blue-300 transition-colors"
          >
            Reset All Tours
          </button>
        </div>
      </div>

      {/* Individual Tour Controls */}
      <div className="space-y-3">
        <h4 className="text-lg font-bold text-white mb-4">Page Tours</h4>

        {tourPages.map((page) => {
          const isCompleted = tourStatus[page.key];

          return (
            <div
              key={page.key}
              className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="text-2xl">{page.icon}</div>
                <div>
                  <div className="font-semibold text-white">{page.name}</div>
                  <div className="text-sm text-slate-400">
                    {page.description}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Status Badge */}
                <div
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    isCompleted
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                  }`}
                >
                  {isCompleted ? "✓ Completed" : "○ Pending"}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleStartTour(page.key)}
                    className="px-3 py-1 bg-primary/20 text-primary rounded-lg text-sm font-medium hover:bg-primary/30 transition-colors"
                  >
                    {isCompleted ? "Replay" : "Start"}
                  </button>

                  {isCompleted && (
                    <button
                      onClick={() => handleResetTour(page.key)}
                      className="px-3 py-1 bg-white/10 text-slate-300 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-xl p-6 border border-primary/20">
        <h4 className="text-lg font-bold text-white mb-3">Quick Actions</h4>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => {
              tourUtils.resetAllTours();
              onNavigate("dashboard");
            }}
            className="px-4 py-2 bg-primary rounded-lg text-white font-medium hover:brightness-110 transition-all"
          >
            🔄 Restart Onboarding
          </button>

          <button
            onClick={() => handleStartTour("ai")}
            className="px-4 py-2 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors"
          >
            🤖 Try AI Hub Tour
          </button>

          <button
            onClick={() => handleStartTour("projects")}
            className="px-4 py-2 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors"
          >
            📁 Projects Tour
          </button>
        </div>
      </div>

      {/* Tour Tips */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/10">
        <h4 className="text-lg font-bold text-white mb-3">💡 Tour Tips</h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>Tours automatically start for new users on each page</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>
              You can skip any tour and replay it later from this panel
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>
              Tours are personalized based on your current context and features
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>
              Use "Reset All Tours" to experience the full onboarding again
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default TourManager;
