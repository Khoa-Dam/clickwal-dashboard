import React from "react";
import ActionCard from "../components/ActionCard";
import ActivityFeed from "../components/ActivityFeed";
import Sidebar from "../components/Sidebar";

const DashboardView: React.FC<{ onNavigate: (view: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 flex flex-col gap-8">
        {/* Welcome Section - Tour Target */}
        <div
          id="dashboard-welcome"
          className="animate-in fade-in slide-in-from-bottom-4 duration-700"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            Good morning, Dev
          </h2>
          <p className="text-slate-400 text-lg font-normal">
            Your ecosystem is healthy. 3 projects deployed on Walrus.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ActionCard
            title="Create New Project"
            description="Initialize a fresh deployment on Sui & Walrus"
            icon="add"
            secondaryIcon="add_circle"
            variant="filled"
            onClick={() => onNavigate("projects")}
          />
          {/* AI Hub Action - Tour Target */}
          <ActionCard
            id="ai-hub-action"
            title="Launch AI Hub"
            description="Access neural optimizers and code analysis"
            icon="smart_toy"
            secondaryIcon="auto_awesome"
            variant="filled"
            onClick={() => onNavigate("ai")}
          />
        </div>

        {/* Activity Feed - Tour Target */}
        <div id="activity-feed-section">
          <ActivityFeed />
        </div>
      </div>

      {/* Sidebar with Network Status - Tour Target */}
      <Sidebar id="network-status-section" onNavigate={onNavigate} />
    </div>
  );
};

export default DashboardView;
