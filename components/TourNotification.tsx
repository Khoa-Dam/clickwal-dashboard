import React, { useEffect } from "react";
import { useTourNotifications } from "../hooks/useTour";

interface TourNotificationProps {
  currentView: string;
  onStartTour?: (tourKey: string) => void;
}

const TourNotification: React.FC<TourNotificationProps> = ({
  currentView,
  onStartTour,
}) => {
  const { notifications, removeNotification, clearAllNotifications } =
    useTourNotifications();

  // Auto-clear old notifications
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      notifications.forEach((notification) => {
        if (now - notification.timestamp > 10000) {
          // 10 seconds
          removeNotification(notification.id);
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [notifications, removeNotification]);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`
            p-4 rounded-xl border backdrop-blur-sm shadow-2xl transform transition-all duration-300 ease-out
            ${
              notification.type === "tour-available"
                ? "bg-primary/10 border-primary/30 text-primary"
                : notification.type === "tour-completed"
                  ? "bg-green-500/10 border-green-500/30 text-green-400"
                  : "bg-yellow-500/10 border-yellow-500/30 text-yellow-400"
            }
          `}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="text-lg">
                  {notification.type === "tour-available" && "🎯"}
                  {notification.type === "tour-completed" && "✅"}
                  {notification.type === "tour-skipped" && "⏭️"}
                </div>
                <div className="font-semibold capitalize">
                  {notification.tourKey.replace("-", " ")} Tour
                </div>
              </div>

              <div className="text-sm opacity-90 mb-3">
                {notification.message}
              </div>

              {/* Action Buttons */}
              {notification.type === "tour-available" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onStartTour?.(notification.tourKey);
                      removeNotification(notification.id);
                    }}
                    className="px-3 py-1 bg-primary text-white rounded-lg text-sm font-medium hover:brightness-110 transition-all"
                  >
                    Start Tour
                  </button>
                  <button
                    onClick={() => removeNotification(notification.id)}
                    className="px-3 py-1 bg-white/10 text-current rounded-lg text-sm font-medium hover:bg-white/20 transition-colors"
                  >
                    Later
                  </button>
                </div>
              )}
            </div>

            {/* Close Button */}
            <button
              onClick={() => removeNotification(notification.id)}
              className="text-current/60 hover:text-current transition-colors"
            >
              <svg
                className="w-4 h-4"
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

          {/* Progress Bar */}
          <div className="mt-3 w-full bg-current/20 rounded-full h-1">
            <div
              className="bg-current h-1 rounded-full transition-all duration-100 ease-linear"
              style={{
                width: `${Math.max(0, 100 - (Date.now() - notification.timestamp) / 100)}%`,
              }}
            />
          </div>
        </div>
      ))}

      {/* Clear All Button */}
      {notifications.length > 1 && (
        <button
          onClick={clearAllNotifications}
          className="w-full p-2 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-lg text-sm font-medium transition-colors border border-white/10"
        >
          Clear All Notifications
        </button>
      )}
    </div>
  );
};

export default TourNotification;
