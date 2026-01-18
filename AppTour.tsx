import React, { useEffect, useState } from "react";
import Joyride, { Step, CallBackProps, STATUS, Styles } from "react-joyride";

interface AppTourProps {
  currentView: string;
  onTourEnd?: () => void;
}

// Tour configurations for different pages
const tourConfigs = {
  dashboard: {
    storageKey: "clickwal_dashboard_tour_completed",
    steps: [
      {
        target: "#dashboard-welcome",
        title: "Welcome aboard! 🚀",
        content:
          "This is your ClickWal project command center. Let's take a quick look at the main features.",
        placement: "bottom" as const,
        disableBeacon: true,
      },
      {
        target: "#network-status-section",
        title: "Network Status 📊",
        content:
          "Stay updated with real-time health metrics of the Sui Network and Walrus Protocol.",
        placement: "left" as const,
      },
      {
        target: "#activity-feed-section",
        title: "Activity History 📋",
        content:
          "Track all your recent deployments, storage updates, and system audits in one place.",
        placement: "top" as const,
      },
      {
        target: "#ai-hub-action",
        title: "Unlock AI Power 🤖",
        content:
          "This is where the magic happens! Launch the AI Hub to build your decentralized apps using natural language. This is your first step to innovation.",
        placement: "top" as const,
        spotlightPadding: 10,
      },
    ],
  },
  projects: {
    storageKey: "clickwal_projects_tour_completed",
    steps: [
      {
        target: "#projects-header",
        title: "Project Management 📁",
        content:
          "Welcome to your project hub! Here you can manage all your decentralized applications and their deployments.",
        placement: "bottom" as const,
        disableBeacon: true,
      },
      {
        target: "#create-project-btn",
        title: "Create New Project ➕",
        content:
          "Click here to create a new project. You can import from GitHub or start from scratch with AI assistance.",
        placement: "bottom" as const,
      },
      {
        target: "#import-project-btn",
        title: "Import from GitHub 📥",
        content:
          "Already have a repository? Import it directly and we'll analyze it for optimal Walrus deployment.",
        placement: "bottom" as const,
      },
      {
        target: "#projects-grid",
        title: "Your Projects 🎯",
        content:
          "All your projects are displayed here with deployment status, last update, and quick actions.",
        placement: "top" as const,
      },
      {
        target: "#project-filters",
        title: "Filter & Search 🔍",
        content:
          "Use filters to quickly find projects by status, framework, or deployment network.",
        placement: "left" as const,
      },
    ],
  },
  "create-project": {
    storageKey: "clickwal_create_project_tour_completed",
    steps: [
      {
        target: "#project-creation-wizard",
        title: "Project Creation Wizard 🧙‍♂️",
        content:
          "This wizard will guide you through creating your decentralized application step by step.",
        placement: "bottom" as const,
        disableBeacon: true,
      },
      {
        target: "#project-name-input",
        title: "Project Details 📝",
        content:
          "Give your project a memorable name and description. This will help you identify it later.",
        placement: "right" as const,
      },
      {
        target: "#framework-selector",
        title: "Choose Framework ⚡",
        content:
          "Select your preferred framework. We support React, Vue, Angular, Next.js, and many more!",
        placement: "top" as const,
      },
      {
        target: "#ai-assistant-panel",
        title: "AI Assistant 🤖",
        content:
          "Our AI can help generate boilerplate code, suggest best practices, and optimize for Walrus deployment.",
        placement: "left" as const,
      },
      {
        target: "#deployment-settings",
        title: "Deployment Configuration ⚙️",
        content:
          "Configure build commands, environment variables, and Walrus-specific settings.",
        placement: "top" as const,
      },
    ],
  },
  deployments: {
    storageKey: "clickwal_deployments_tour_completed",
    steps: [
      {
        target: "#deployments-overview",
        title: "Deployment Center 🚀",
        content:
          "Monitor all your deployments in real-time. Track build progress, view logs, and manage your live sites.",
        placement: "bottom" as const,
        disableBeacon: true,
      },
      {
        target: "#deployment-status-filters",
        title: "Status Filters 📊",
        content:
          "Filter deployments by status: Building, Success, Failed, or Cancelled to quickly find what you need.",
        placement: "right" as const,
      },
      {
        target: "#deployment-logs-panel",
        title: "Build Logs 📋",
        content:
          "Click on any deployment to view detailed build logs, error messages, and deployment metrics.",
        placement: "left" as const,
      },
      {
        target: "#preview-links-section",
        title: "Preview Your Site 👀",
        content:
          "Access your deployed site through multiple preview options: Walrus URL, Backend Proxy, or SuiNS domain.",
        placement: "top" as const,
      },
      {
        target: "#deployment-actions",
        title: "Quick Actions ⚡",
        content:
          "Redeploy, cancel builds, or configure webhooks directly from the deployment panel.",
        placement: "bottom" as const,
      },
    ],
  },
  ai: {
    storageKey: "clickwal_ai_hub_tour_completed",
    steps: [
      {
        target: "#ai-hub-welcome",
        title: "AI Hub - Your Creative Partner 🎨",
        content:
          "Welcome to the AI Hub! Transform your ideas into deployable applications using natural language.",
        placement: "bottom" as const,
        disableBeacon: true,
      },
      {
        target: "#ai-chat-interface",
        title: "AI Chat Interface 💬",
        content:
          "Describe your app idea in plain English. Our AI will generate code, suggest architectures, and create deployment-ready projects.",
        placement: "right" as const,
      },
      {
        target: "#design-prototype-tool",
        title: "Design to Code 🎨➡️💻",
        content:
          "Upload wireframes or sketches and watch AI convert them into working React components with Tailwind CSS.",
        placement: "top" as const,
      },
      {
        target: "#code-generation-panel",
        title: "Smart Code Generation ⚡",
        content:
          "Generate components, API endpoints, database schemas, and deployment configurations with AI assistance.",
        placement: "left" as const,
      },
      {
        target: "#ai-optimization-suggestions",
        title: "Optimization Insights 📈",
        content:
          "Get AI-powered suggestions for performance, security, and Walrus-specific optimizations.",
        placement: "bottom" as const,
      },
    ],
  },
  settings: {
    storageKey: "clickwal_settings_tour_completed",
    steps: [
      {
        target: "#settings-overview",
        title: "Settings & Configuration ⚙️",
        content:
          "Customize your ClickWal experience and configure platform settings for optimal performance.",
        placement: "bottom" as const,
        disableBeacon: true,
      },
      {
        target: "#wallet-connection-section",
        title: "Wallet Integration 👛",
        content:
          "Connect your Sui wallet to enable SuiNS domain attachment and access private encrypted sites.",
        placement: "right" as const,
      },
      {
        target: "#network-configuration",
        title: "Network Settings 🌐",
        content:
          "Switch between Testnet and Mainnet, configure custom RPC endpoints, and manage network preferences.",
        placement: "top" as const,
      },
      {
        target: "#cli-status-panel",
        title: "CLI Tools Status 🛠️",
        content:
          "Check the availability of required CLI tools like site-builder and configure local development environment.",
        placement: "left" as const,
      },
      {
        target: "#api-keys-section",
        title: "API Configuration 🔑",
        content:
          "Manage GitHub tokens, Walrus endpoints, and other API configurations for seamless integration.",
        placement: "bottom" as const,
      },
    ],
  },
  pricing: {
    storageKey: "clickwal_pricing_tour_completed",
    steps: [
      {
        target: "#pricing-overview",
        title: "Transparent Pricing 💰",
        content:
          "Understand ClickWal's pricing model and choose the plan that fits your deployment needs.",
        placement: "bottom" as const,
        disableBeacon: true,
      },
      {
        target: "#free-tier-features",
        title: "Free Tier Benefits 🆓",
        content:
          "Start with our generous free tier: unlimited public deployments, basic AI features, and community support.",
        placement: "right" as const,
      },
      {
        target: "#pro-features-list",
        title: "Pro Features 🚀",
        content:
          "Unlock advanced AI capabilities, private deployments with Seal encryption, priority support, and custom domains.",
        placement: "top" as const,
      },
      {
        target: "#enterprise-solutions",
        title: "Enterprise Solutions 🏢",
        content:
          "Custom deployment pipelines, dedicated support, SLA guarantees, and white-label solutions for teams.",
        placement: "left" as const,
      },
      {
        target: "#cost-calculator",
        title: "Cost Calculator 📊",
        content:
          "Estimate your monthly costs based on storage usage, deployment frequency, and feature requirements.",
        placement: "bottom" as const,
      },
    ],
  },
} as const;

const AppTour: React.FC<AppTourProps> = ({ currentView, onTourEnd }) => {
  const [run, setRun] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  // Get current tour configuration
  const currentTour = tourConfigs[currentView as keyof typeof tourConfigs];
  const steps: Step[] = currentTour?.steps ? [...currentTour.steps] : [];

  useEffect(() => {
    setMounted(true);

    // Check if current view has a tour configuration
    if (!currentTour) {
      setRun(false);
      return;
    }

    // Check if user has already seen this tour
    const hasSeenTour = localStorage.getItem(currentTour.storageKey);

    if (!hasSeenTour) {
      const timer = setTimeout(() => {
        setRun(true);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setRun(false);
    }
  }, [currentView, currentTour]);

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];

    if (finishedStatuses.includes(status)) {
      setRun(false);
      if (currentTour) {
        localStorage.setItem(currentTour.storageKey, "true");
      }
      if (onTourEnd) onTourEnd();
    }
  };

  // Enhanced tour styles with better visual hierarchy
  const tourStyles: Partial<Styles> = {
    options: {
      primaryColor: "#3793f6",
      textColor: "#f1f5f9",
      backgroundColor: "#161b22",
      arrowColor: "#161b22",
      overlayColor: "rgba(0, 0, 0, 0.85)",
      zIndex: 10000,
    },
    tooltipContainer: {
      textAlign: "left" as const,
      fontFamily: "Space Grotesk, sans-serif",
      borderRadius: "20px",
      padding: "24px",
      border: "1px solid #223149",
      boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
      maxWidth: "400px",
    },
    tooltipTitle: {
      fontWeight: 900,
      fontSize: "22px",
      marginBottom: "12px",
      color: "#3793f6",
      letterSpacing: "-0.03em",
    },
    tooltipContent: {
      fontSize: "15px",
      lineHeight: "1.6",
      color: "#94a3b8",
      marginBottom: "20px",
    },
    buttonNext: {
      backgroundColor: "#3793f6",
      borderRadius: "12px",
      fontSize: "14px",
      fontWeight: 800,
      padding: "12px 24px",
      boxShadow: "0 8px 20px 0 rgba(55, 147, 246, 0.4)",
      border: "none",
      cursor: "pointer",
      transition: "all 0.2s ease",
    },
    buttonBack: {
      color: "#94a3b8",
      fontSize: "14px",
      fontWeight: 600,
      marginRight: "15px",
      background: "transparent",
      border: "none",
      cursor: "pointer",
    },
    buttonSkip: {
      color: "#64748b",
      fontSize: "12px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.15em",
      background: "transparent",
      border: "none",
      cursor: "pointer",
    },
    spotlight: {
      borderRadius: "8px",
    },
    beacon: {
      inner: "#3793f6",
      outer: "rgba(55, 147, 246, 0.3)",
    } as any,
  };

  // Don't render if not mounted or no tour configuration
  if (!mounted || !currentTour) return null;

  // Get dynamic locale based on current tour
  const getLocale = () => {
    const baseLocale = {
      back: "← Back",
      close: "Close",
      next: "Next →",
      skip: "Skip Tour",
    };

    // Customize last button text based on current view
    switch (currentView) {
      case "dashboard":
        return { ...baseLocale, last: "🚀 Explore AI Hub" };
      case "projects":
        return { ...baseLocale, last: "✨ Create Project" };
      case "create-project":
        return { ...baseLocale, last: "🎯 Start Building" };
      case "deployments":
        return { ...baseLocale, last: "📊 View Analytics" };
      case "ai":
        return { ...baseLocale, last: "🤖 Start Creating" };
      case "settings":
        return { ...baseLocale, last: "💾 Save Settings" };
      case "pricing":
        return { ...baseLocale, last: "🚀 Get Started" };
      default:
        return { ...baseLocale, last: "Finish Tour" };
    }
  };

  return (
    <Joyride
      callback={handleJoyrideCallback}
      continuous
      hideCloseButton
      run={run}
      scrollToFirstStep
      showProgress
      showSkipButton
      steps={steps}
      styles={tourStyles}
      disableScrolling={false}
      locale={getLocale()}
      floaterProps={{
        disableAnimation: false,
      }}
    />
  );
};

// Utility functions for tour management
export const tourUtils = {
  // Reset all tours (useful for testing or onboarding reset)
  resetAllTours: () => {
    Object.values(tourConfigs).forEach((config) => {
      localStorage.removeItem(config.storageKey);
    });
  },

  // Reset specific tour
  resetTour: (viewName: keyof typeof tourConfigs) => {
    const config = tourConfigs[viewName];
    if (config) {
      localStorage.removeItem(config.storageKey);
    }
  },

  // Check if user has completed a specific tour
  hasTourCompleted: (viewName: keyof typeof tourConfigs): boolean => {
    const config = tourConfigs[viewName];
    return config ? !!localStorage.getItem(config.storageKey) : true;
  },

  // Get tour completion status for all pages
  getTourStatus: () => {
    return Object.entries(tourConfigs).reduce(
      (status, [viewName, config]) => {
        status[viewName] = !!localStorage.getItem(config.storageKey);
        return status;
      },
      {} as Record<string, boolean>,
    );
  },

  // Force start a tour (even if completed before)
  forceTour: (viewName: keyof typeof tourConfigs) => {
    const config = tourConfigs[viewName];
    if (config) {
      localStorage.removeItem(config.storageKey);
      // Trigger a custom event to restart tour
      window.dispatchEvent(
        new CustomEvent("force-tour", { detail: { viewName } }),
      );
    }
  },
};

export default AppTour;
