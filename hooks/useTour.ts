import { useState, useEffect } from "react";
import { tourUtils } from "../AppTour";

type TourKey =
  | "dashboard"
  | "projects"
  | "create-project"
  | "deployments"
  | "ai"
  | "settings"
  | "pricing";

export const useTour = (currentView: string) => {
  const [tourStatus, setTourStatus] = useState<Record<string, boolean>>({});
  const [isAnyTourActive, setIsAnyTourActive] = useState(false);

  // Update tour status when view changes
  useEffect(() => {
    const status = tourUtils.getTourStatus();
    setTourStatus(status);
  }, [currentView]);

  // Check if current view has a pending tour
  const hasPendingTour = (viewName: string): boolean => {
    return !tourUtils.hasTourCompleted(viewName as TourKey);
  };

  // Start a specific tour
  const startTour = (viewName: TourKey) => {
    tourUtils.forceTour(viewName);
    setIsAnyTourActive(true);
  };

  // Reset a specific tour
  const resetTour = (viewName: TourKey) => {
    tourUtils.resetTour(viewName);
    const newStatus = tourUtils.getTourStatus();
    setTourStatus(newStatus);
  };

  // Reset all tours
  const resetAllTours = () => {
    tourUtils.resetAllTours();
    const newStatus = tourUtils.getTourStatus();
    setTourStatus(newStatus);
  };

  // Get completion percentage
  const getCompletionPercentage = (): number => {
    const completed = Object.values(tourStatus).filter(Boolean).length;
    const total = Object.keys(tourStatus).length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  // Get next recommended tour
  const getNextRecommendedTour = (): TourKey | null => {
    const tourOrder: TourKey[] = [
      "dashboard",
      "projects",
      "create-project",
      "ai",
      "deployments",
      "settings",
      "pricing",
    ];

    for (const tour of tourOrder) {
      if (!tourStatus[tour]) {
        return tour;
      }
    }
    return null;
  };

  // Check if user is a first-time visitor
  const isFirstTimeUser = (): boolean => {
    return Object.values(tourStatus).every((completed) => !completed);
  };

  // Get tour statistics
  const getTourStats = () => {
    const completed = Object.values(tourStatus).filter(Boolean).length;
    const total = Object.keys(tourStatus).length;
    const remaining = total - completed;

    return {
      completed,
      total,
      remaining,
      percentage: getCompletionPercentage(),
      isComplete: completed === total,
      nextTour: getNextRecommendedTour(),
      isFirstTime: isFirstTimeUser(),
    };
  };

  return {
    tourStatus,
    isAnyTourActive,
    hasPendingTour,
    startTour,
    resetTour,
    resetAllTours,
    getCompletionPercentage,
    getNextRecommendedTour,
    isFirstTimeUser,
    getTourStats,
    setIsAnyTourActive,
  };
};

// Hook for tour notifications
export const useTourNotifications = () => {
  const [notifications, setNotifications] = useState<
    Array<{
      id: string;
      type: "tour-available" | "tour-completed" | "tour-skipped";
      message: string;
      tourKey: TourKey;
      timestamp: number;
    }>
  >([]);

  const addNotification = (
    type: "tour-available" | "tour-completed" | "tour-skipped",
    message: string,
    tourKey: TourKey,
  ) => {
    const notification = {
      id: `${type}-${tourKey}-${Date.now()}`,
      type,
      message,
      tourKey,
      timestamp: Date.now(),
    };

    setNotifications((prev) => [...prev, notification]);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== notification.id));
    }, 5000);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return {
    notifications,
    addNotification,
    removeNotification,
    clearAllNotifications,
  };
};

// Hook for tour analytics
export const useTourAnalytics = () => {
  const trackTourEvent = (
    event: "started" | "completed" | "skipped" | "step-viewed",
    tourKey: TourKey,
    stepIndex?: number,
  ) => {
    // In a real app, you'd send this to your analytics service
    const eventData = {
      event,
      tourKey,
      stepIndex,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    };

    console.log("Tour Analytics:", eventData);

    // Store locally for demo purposes
    const existingData = JSON.parse(
      localStorage.getItem("tour-analytics") || "[]",
    );
    existingData.push(eventData);
    localStorage.setItem("tour-analytics", JSON.stringify(existingData));
  };

  const getTourAnalytics = () => {
    return JSON.parse(localStorage.getItem("tour-analytics") || "[]");
  };

  const clearAnalytics = () => {
    localStorage.removeItem("tour-analytics");
  };

  return {
    trackTourEvent,
    getTourAnalytics,
    clearAnalytics,
  };
};
