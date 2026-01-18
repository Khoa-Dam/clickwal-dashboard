import React, { useState } from "react";
import { useTour } from "../hooks/useTour";

interface TourProgressProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const TourProgress: React.FC<TourProgressProps> = ({
  currentView,
  onNavigate,
}) => {
  const { getTourStats, startTour, resetAllTours } = useTour(currentView);
  const [isExpanded, setIsExpanded] = useState(false);

  const stats = getTourStats();

  // Don't show if all tours are completed
  if (stats.isComplete) return null;

  return (
    <div className="relative">
      {/* Progress Indicator Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 px-3 py-2 bg-primary/10 hover:bg-primary/20 rounded-lg border border-primary/30 transition-all group"
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 relative">
            {/* Circular Progress */}
            <svg className="w-6 h-6 transform -rotate-90" viewBox="0 0 24 24">
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-white/20"
              />
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 10}`}
                strokeDashoffset={`${2 * Math.PI * 10 * (1 - stats.percentage / 100)}`}
                className="text-primary transition-all duration-500"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">
                {stats.percentage}%
              </span>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-medium text-white">Tours</div>
            <div className="text-xs text-slate-400">
              {stats.completed}/{stats.total}
            </div>
          </div>
        </div>

        <div
          className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
        >
          <svg
            className="w-4 h-4 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </button>

      {/* Expanded Panel */}
      {isExpanded && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-background-dark border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-white/10 bg-gradient-to-r from-primary/10 to-blue-500/10">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white">Tour Progress</h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="mt-2 flex items-center gap-4">
              <div className="text-2xl font-black text-primary">
                {stats.percentage}%
              </div>
              <div className="text-sm text-slate-300">
                {stats.completed} of {stats.total} tours completed
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-4">
            {/* Next Recommended Tour */}
            {stats.nextTour && (
              <div className="bg-primary/10 rounded-lg p-3 border border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-primary">
                      Next Recommended
                    </div>
                    <div className="text-sm text-slate-300 capitalize">
                      {stats.nextTour.replace("-", " ")} Tour
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      startTour(stats.nextTour!);
                      onNavigate(stats.nextTour!);
                      setIsExpanded(false);
                    }}
                    className="px-3 py-1 bg-primary text-white rounded-lg text-sm font-medium hover:brightness-110 transition-all"
                  >
                    Start
                  </button>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-white/5 rounded-lg border border-green-500/20 hover:border-green-500/40 transition-colors">
                <div className="text-2xl font-black text-green-400">
                  {stats.completed}
                </div>
                <div className="text-xs text-slate-400 font-semibold mt-1">
                  Completed
                </div>
                <div className="text-xs text-green-300/60 mt-1 flex items-center justify-center gap-1">
                  <span>✓</span>
                  <span>Tours Done</span>
                </div>
              </div>
              <div className="text-center p-3 bg-white/5 rounded-lg border border-yellow-500/20 hover:border-yellow-500/40 transition-colors">
                <div className="text-2xl font-black text-yellow-400">
                  {stats.remaining}
                </div>
                <div className="text-xs text-slate-400 font-semibold mt-1">
                  Remaining
                </div>
                <div className="text-xs text-yellow-300/60 mt-1 flex items-center justify-center gap-1">
                  <span>○</span>
                  <span>To Explore</span>
                </div>
              </div>
              <div className="text-center p-3 bg-white/5 rounded-lg border border-primary/20 hover:border-primary/40 transition-colors">
                <div className="text-2xl font-black text-primary">
                  {stats.total}
                </div>
                <div className="text-xs text-slate-400 font-semibold mt-1">
                  Total Tours
                </div>
                <div className="text-xs text-primary/60 mt-1 flex items-center justify-center gap-1">
                  <span>🎯</span>
                  <span>Available</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  resetAllTours();
                  onNavigate("dashboard");
                  setIsExpanded(false);
                }}
                className="flex-1 px-3 py-2 bg-white/10 text-white rounded-lg text-sm font-medium hover:bg-white/20 transition-colors"
              >
                🔄 Restart All
              </button>
              <button
                onClick={() => onNavigate("settings")}
                className="flex-1 px-3 py-2 bg-white/10 text-white rounded-lg text-sm font-medium hover:bg-white/20 transition-colors"
              >
                ⚙️ Manage
              </button>
            </div>

            {/* First Time User Message */}
            {stats.isFirstTime && (
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-3 border border-blue-500/20">
                <div className="flex items-start gap-2">
                  <div className="text-blue-400 mt-0.5">👋</div>
                  <div>
                    <div className="font-medium text-blue-300">
                      Welcome to ClickWal!
                    </div>
                    <div className="text-sm text-slate-300 mt-1">
                      Take our guided tours to learn all the features and get
                      the most out of your decentralized deployment experience.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TourProgress;
