import React from "react";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../constants.tsx";

const ProjectsView: React.FC<{ onNavigate?: (view: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <div className="flex flex-col">
      <nav className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-8">
        <button className="hover:text-primary transition-colors">Home</button>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-slate-100 font-semibold">Projects</span>
      </nav>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-9">
          {/* Projects Header - Tour Target */}
          <div
            id="projects-header"
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-3xl font-black tracking-tight">
                Active Projects
              </h2>
              <p className="text-slate-400 mt-1">
                Manage and monitor your Walrus-powered decentralized
                applications.
              </p>
            </div>
            {/* Create Project Button - Tour Target */}
            <button
              id="create-project-btn"
              onClick={() => onNavigate?.("create-project")}
              className="bg-primary text-background-dark px-6 py-2.5 rounded-lg font-bold hover:opacity-90 transition-all flex items-center gap-2 shadow-lg shadow-primary/10"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              Create Project
            </button>
          </div>

          {/* Projects Grid - Tour Target */}
          <div
            id="projects-grid"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}

            {/* Import Project Button - Tour Target */}
            <div
              id="import-project-btn"
              onClick={() => onNavigate?.("import-project")}
              className="group flex flex-col items-center justify-center p-8 border-2 border-dashed border-border-dark rounded-xl hover:border-primary/50 hover:bg-surface-dark transition-all cursor-pointer min-h-[220px]"
            >
              <div className="size-12 rounded-full border-2 border-border-dark flex items-center justify-center mb-4 group-hover:border-primary group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined">upload</span>
              </div>
              <span className="text-sm font-bold text-slate-500 group-hover:text-primary transition-colors">
                Import Project
              </span>
            </div>
          </div>
        </div>

        {/* Project Filters/Stats Sidebar - Tour Target */}
        <div
          id="project-filters"
          className="col-span-12 lg:col-span-3 space-y-6"
        >
          <div className="bg-surface-dark border border-border-dark rounded-xl p-5">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-primary">
                  analytics
                </span>
                Project Statistics
              </h3>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-background-dark/50 border border-border-dark rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-1.5 py-0.5 rounded uppercase">
                    Storage Utilization
                  </span>
                  <span className="text-[10px] text-slate-500">Global</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-black text-white">
                    5.95{" "}
                    <span className="text-sm font-normal text-slate-500">
                      TB
                    </span>
                  </span>
                  <span className="text-[10px] text-emerald-500 font-bold">
                    +12%
                  </span>
                </div>
              </div>

              <div className="p-4 bg-background-dark/50 border border-border-dark rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded uppercase">
                    Deployment Uptime
                  </span>
                  <span className="text-[10px] text-slate-500">24h</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-black text-white">
                    99.98
                    <span className="text-sm font-normal text-slate-500">
                      %
                    </span>
                  </span>
                  <span className="text-[10px] text-emerald-500 font-bold">
                    Optimal
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-1">
                  Recent Activity
                </h4>
                <div className="space-y-4">
                  <div className="flex gap-3 items-start">
                    <div className="size-2 mt-1.5 rounded-full bg-primary shrink-0"></div>
                    <div>
                      <p className="text-xs text-slate-300">
                        Successfully deployed{" "}
                        <span className="font-bold">v1.0.2</span> to{" "}
                        <span className="font-bold">NFT-Market</span>
                      </p>
                      <span className="text-[10px] text-slate-500">
                        14 minutes ago
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div className="size-2 mt-1.5 rounded-full bg-blue-400 shrink-0"></div>
                    <div>
                      <p className="text-xs text-slate-300">
                        New blob registered on{" "}
                        <span className="font-bold">Walrus-Docs</span>
                      </p>
                      <span className="text-[10px] text-slate-500">
                        2 hours ago
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div className="size-2 mt-1.5 rounded-full bg-slate-500 shrink-0"></div>
                    <div>
                      <p className="text-xs text-slate-300">
                        Billing period updated for{" "}
                        <span className="font-bold">Analytics</span>
                      </p>
                      <span className="text-[10px] text-slate-500">
                        Yesterday
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full mt-8 py-2.5 text-xs font-bold text-slate-500 hover:text-primary border border-border-dark rounded-lg hover:border-primary/50 transition-all flex items-center justify-center gap-2">
              View Detailed Metrics
              <span className="material-symbols-outlined text-sm">
                trending_up
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsView;
