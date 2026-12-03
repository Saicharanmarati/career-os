import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  FolderGit2,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { CareerProject, StudentProfile } from '../types';

interface ProjectsViewProps {
  profile: StudentProfile;
  projects: CareerProject[];
  onToggleProjectMilestone: (projectId: string, milestoneId: string) => void;
  onGenerateProjects: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  profile,
  projects,
  onToggleProjectMilestone,
  onGenerateProjects,
  isLoading,
  error,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  const filtered = projects.filter(
    (p) =>
      difficultyFilter === 'All' ||
      p.difficulty.toLowerCase() === difficultyFilter.toLowerCase()
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-400 mb-1">
            Module 4 · Practical Project Finder
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white">
            Build Real Portfolio Projects
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Hands-on projects matched to {profile.name}’s current skills and {profile.careerGoal || 'career'} roadmap. Complete milestones to move from Beginner to Capstone.
          </p>
        </div>

        <button
          type="button"
          onClick={onGenerateProjects}
          disabled={isLoading}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white brand-gradient-bg rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {isLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3.5 h-3.5" />
          )}
          <span>{isLoading ? 'Generating Projects...' : 'Generate New Ideas with AI'}</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 text-xs text-amber-200">
          {error}
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex items-center gap-1.5">
        {['All', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
          <button
            key={diff}
            type="button"
            onClick={() => setDifficultyFilter(diff)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              difficultyFilter === diff
                ? 'bg-blue-600 text-white'
                : 'bg-[#0F172A] border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {diff}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-5">
          {filtered.map((project) => {
            const doneCount = project.milestones.filter((m) => m.completed).length;
            const totalCount = project.milestones.length;
            const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

            return (
              <article key={project.id} className="glass-surface rounded-2xl p-6 space-y-5">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="text-xs text-slate-400">
                      <span className="text-blue-400 font-medium">{project.difficulty}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono tabular-nums">{project.estimatedWeeks} weeks</span>
                      <span aria-hidden="true"> · </span>
                      <span
                        className={
                          project.status === 'Completed'
                            ? 'text-emerald-400 font-medium'
                            : project.status === 'In Progress'
                            ? 'text-amber-300 font-medium'
                            : 'text-slate-400'
                        }
                      >
                        {project.status}
                      </span>
                    </div>
                    <h2 className="text-xl font-semibold text-white">{project.title}</h2>
                    <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                      {project.description}
                    </p>
                  </div>

                  <div className="md:text-right shrink-0">
                    <div className="text-lg font-semibold font-mono tabular-nums text-white">
                      {pct}%
                    </div>
                    <div className="text-xs text-slate-400">
                      {doneCount}/{totalCount} milestones
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-xs border-y border-slate-800/80 py-3">
                  <div>
                    <span className="text-slate-400">Technologies: </span>
                    <span className="text-slate-200 font-medium">
                      {project.technologies.join(' · ')}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Skills Gained: </span>
                    <span className="text-slate-200">
                      {project.skillsGained.join(' · ')}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-medium text-slate-400 mb-2">
                    Implementation Milestones
                  </h3>
                  <div className="divide-y divide-slate-800/60">
                    {project.milestones.map((ms) => (
                      <button
                        key={ms.id}
                        type="button"
                        onClick={() => onToggleProjectMilestone(project.id, ms.id)}
                        className="w-full py-2.5 flex items-center gap-3 text-left hover:bg-slate-800/30 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                      >
                        {ms.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        <span
                          className={`text-sm ${
                            ms.completed ? 'line-through text-slate-500' : 'text-slate-100'
                          }`}
                        >
                          {ms.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="glass-surface rounded-2xl p-10 text-center space-y-3">
          <FolderGit2 className="w-8 h-8 text-blue-400 mx-auto" />
          <h3 className="text-base font-semibold text-white">No projects found in this filter</h3>
          <p className="text-sm text-slate-400">
            Switch filter to “All” or generate tailored project ideas with Gemini AI.
          </p>
        </div>
      )}
    </div>
  );
};
