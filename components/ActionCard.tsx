import React from "react";

interface ActionCardProps {
  id?: string;
  title: string;
  description: string;
  icon: string;
  secondaryIcon: string;
  variant?: "outline" | "filled";
  onClick?: () => void;
}

const ActionCard: React.FC<ActionCardProps> = ({
  id,
  title,
  description,
  icon,
  secondaryIcon,
  variant = "outline",
  onClick,
}) => {
  return (
    <div
      id={id}
      onClick={onClick}
      className="group relative overflow-hidden bg-surface-dark border border-border-dark p-6 rounded-xl flex flex-col justify-between h-48 cursor-pointer transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
    >
      <div className="absolute -right-4 -top-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <span className="material-symbols-outlined text-9xl">
          {secondaryIcon}
        </span>
      </div>

      <div
        className={`${variant === "filled" ? "bg-primary text-background-dark shadow-lg shadow-primary/20" : "bg-primary/10 text-primary"} w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}
      >
        <span className="material-symbols-outlined font-bold">{icon}</span>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-1">{title}</h3>
        <p className="text-slate-400 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default ActionCard;
