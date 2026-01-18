import React, { useState } from "react";
import Header from "./components/Header";
import DashboardView from "./views/DashboardView";
import ProjectsView from "./views/ProjectsView";
import DeploymentsView from "./views/DeploymentsView";
import AIHubView from "./views/AIHubView";
import SettingsView from "./views/SettingsView";
import PricingView from "./views/PricingView";
import CreateProjectView from "./views/CreateProjectView";
import CodeView from "./views/CodeView";
import SuccessDeploymentView from "./views/SuccessDeploymentView";
import DesignPrototypeView from "./views/DesignPrototypeView";
import AppTour from "./AppTour";
import TourProgress from "./components/TourProgress";
import TourNotification from "./components/TourNotification";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState("dashboard");
  const [createProjectMode, setCreateProjectMode] = useState<"new" | "import">(
    "new",
  );

  return (
    <div className="min-h-screen bg-background-dark text-slate-100 selection:bg-primary/30 flex flex-col">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      <main className="max-w-[1440px] mx-auto w-full p-6 md:p-10 flex-grow">
        {currentView === "design-prototype" ? (
          <DesignPrototypeView
            onBack={() => setCurrentView("ai")}
            onConvert={() => {
              // Convert design to code - could navigate to create project or show code
              setCurrentView("create-project");
              setCreateProjectMode("new");
            }}
          />
        ) : currentView === "dashboard" ? (
          <DashboardView onNavigate={setCurrentView} />
        ) : currentView === "projects" ? (
          <ProjectsView
            onNavigate={(view) => {
              if (view === "create-project") setCreateProjectMode("new");
              else if (view === "import-project")
                setCreateProjectMode("import");
              setCurrentView(view);
            }}
          />
        ) : currentView === "create-project" ||
          currentView === "import-project" ? (
          <CreateProjectView
            mode={createProjectMode}
            onBack={() => setCurrentView("projects")}
            onDeploy={() => setCurrentView("success-deployment")}
          />
        ) : currentView === "code-view" ? (
          <CodeView
            onBack={() => setCurrentView("ai")}
            onDeploy={() => setCurrentView("success-deployment")}
          />
        ) : currentView === "success-deployment" ? (
          <SuccessDeploymentView
            onBackToDashboard={() => setCurrentView("dashboard")}
          />
        ) : currentView === "deployments" ? (
          <DeploymentsView />
        ) : currentView === "ai" ? (
          <AIHubView onNavigate={setCurrentView} />
        ) : currentView === "settings" ? (
          <SettingsView />
        ) : currentView === "pricing" ? (
          <PricingView />
        ) : (
          <DashboardView onNavigate={setCurrentView} />
        )}
      </main>

      <footer className="max-w-[1440px] mx-auto w-full px-6 md:px-10 pb-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
        <span>&copy; 2024 ClickWal Dashboard. Powered by Sui.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary transition-colors">
            Documentation
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            API Reference
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Support
          </a>
        </div>
      </footer>

      {/* Tour System */}
      <AppTour currentView={currentView} />
      <TourNotification
        currentView={currentView}
        onStartTour={(tourKey) => setCurrentView(tourKey)}
      />
    </div>
  );
};

export default App;
