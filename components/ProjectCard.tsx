
import React from 'react';
import { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const statusColors = {
    Live: 'text-emerald-500 bg-emerald-500/10',
    Staging: 'text-blue-400 bg-blue-400/10',
    Pending: 'text-amber-500 bg-amber-500/10',
  };

  return (
    <div className="group relative flex flex-col p-5 bg-surface-dark border border-border-dark rounded-xl hover:border-primary/50 transition-all cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className={`size-12 rounded-lg ${project.iconBg} ${project.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
          <span className="material-symbols-outlined text-2xl">{project.icon}</span>
        </div>
        <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${statusColors[project.status]}`}>
          {project.status}
        </span>
      </div>
      
      <h4 className="font-bold text-lg mb-1">{project.name}</h4>
      <p className="text-xs text-slate-400 mb-6">{project.description}</p>
      
      <div className="mt-auto pt-4 border-t border-border-dark flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm text-slate-500">storage</span>
          <span className="text-xs font-mono text-slate-400">{project.storage}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm text-slate-500">history</span>
          <span className="text-xs font-mono text-slate-400">{project.deploys} Deploys</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
