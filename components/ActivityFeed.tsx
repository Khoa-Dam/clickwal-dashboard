
import React from 'react';

const GUIDE_STEPS = [
  {
    id: 1,
    icon: 'link',
    iconColor: 'bg-primary/10 text-primary',
    title: 'Connect GitHub',
    description: 'Link your GitHub account to import repositories',
    step: 'Step 1'
  },
  {
    id: 2,
    icon: 'folder_open',
    iconColor: 'bg-emerald-500/10 text-emerald-500',
    title: 'Create New Project',
    description: 'Select repo and configure build settings for your project',
    step: 'Step 2'
  },
  {
    id: 3,
    icon: 'rocket_launch',
    iconColor: 'bg-blue-500/10 text-blue-500',
    title: 'Deploy to Walrus',
    description: 'Build and deploy your site to Walrus Network in minutes',
    step: 'Step 3'
  },
  {
    id: 4,
    icon: 'visibility',
    iconColor: 'bg-purple-500/10 text-purple-500',
    title: 'Preview & Share',
    description: 'View your site and share the link with everyone',
    step: 'Step 4'
  }
];

const ActivityFeed: React.FC = () => {
  return (
    <div className="bg-surface-dark border border-border-dark rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border-dark">
        <h3 className="font-bold text-lg">🚀 Getting Started</h3>
        <button className="text-primary text-xs font-bold uppercase tracking-widest hover:underline">Docs</button>
      </div>
      <div className="divide-y divide-border-dark">
        {GUIDE_STEPS.map((step) => (
          <div key={step.id} className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 transition-colors cursor-pointer">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${step.iconColor}`}>
              <span className="material-symbols-outlined text-xl">{step.icon}</span>
            </div>
            <div className="flex-grow">
              <p className="text-sm font-semibold">{step.title}</p>
              <p className="text-xs text-slate-400">
                {step.description}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-primary whitespace-nowrap font-bold">{step.step}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
