import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  GitBranch,
  Loader2,
  Map,
  RefreshCw,
} from 'lucide-react';
import { CareerRoadmap, StudentProfile } from '../types';

interface RoadmapViewProps {
  profile: StudentProfile;
  roadmap: CareerRoadmap | null;
  roadmapPercentage: number;
  completedTasksCount: number;
  totalTasksCount: number;
  onToggleTask: (milestoneId: string, taskId: string) => void;
  onRegenerateRoadmap: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  profile,
  roadmap,
  roadmapPercentage,
  completedTasksCount,
  totalTasksCount,
  onToggleTask,
  onRegenerateRoadmap,
  isLoading,
  error,
}) => {
  const [levelFilter, setLevelFilter] = useState<string>('All');

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredMilestones =
    roadmap?.milestones.filter(
      (m) => levelFilter === 'All' || m.level.toLowerCase() === levelFilter.toLowerCase()
    ) ?? [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-400 mb-1">
            Module 2 · Personalised Career Roadmap
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white">
            {roadmap?.careerGoal || profile.careerGoal || 'Your'} Roadmap
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            {roadmap?.overview ||
              `Step-by-step milestones tailored for ${profile.yearOrGrade} (${profile.stream}).`}
          </p>
        </div>

        <button
          type="button"
          onClick={onRegenerateRoadmap}
          disabled={isLoading}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white brand-gradient-bg rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {isLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <RefreshCw className="w-3.5 h-3.5" />
          )}
          <span>{isLoading ? 'Generating Roadmap...' : 'Regenerate with AI'}</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 text-xs text-amber-200">
          {error}
        </div>
      )}

      {roadmap ? (
        <>
          {/* Progress Summary + Level Filter */}
          <div className="glass-surface rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 flex-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">
                  Overall Completion · {roadmap.estimatedDuration}
                </span>
                <span className="font-mono tabular-nums text-blue-400">
                  {completedTasksCount}/{totalTasksCount} tasks ({roadmapPercentage}%)
                </span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full brand-gradient-bg transition-all duration-300"
                  style={{ width: `${roadmapPercentage}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#0B1120] border border-slate-800 rounded-lg shrink-0">
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Milestones Timeline */}
          <div className="space-y-5">
            {filteredMilestones.map((ms, idx) => {
              const msDone = ms.tasks.filter((t) => t.completed).length;
              const msTotal = ms.tasks.length;
              const msCompleted = msTotal > 0 && msDone === msTotal;

              return (
                <article key={ms.id} className="glass-surface rounded-2xl p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono text-blue-400">0{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ms.level}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ms.timeframe}</span>
                        {msCompleted && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-400 font-medium">Completed</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-white">{ms.title}</h3>
                      <p className="text-sm text-slate-300">{ms.description}</p>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      <div className="text-sm font-mono tabular-nums font-semibold text-white">
                        {msDone}/{msTotal} Done
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        Skills: {ms.skillsUnlocked.join(', ')}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-lg px-3.5 py-2">
                    Weekly Target: {ms.weeklyTarget}
                  </div>

                  <div className="divide-y divide-slate-800/70">
                    {ms.tasks.map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => onToggleTask(ms.id, task.id)}
                        className="w-full py-3 flex items-center justify-between gap-4 text-left hover:bg-slate-800/30 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          {task.completed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                          )}
                          <span
                            className={`text-sm ${
                              task.completed ? 'line-through text-slate-500' : 'text-slate-100'
                            }`}
                          >
                            {task.title}
                          </span>
                        </div>
                        <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                          {task.estimatedHours} hrs
                        </span>
                      </button>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Alternative Pathways */}
          {roadmap.alternativePathways && roadmap.alternativePathways.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <GitBranch className="w-4 h-4 text-violet-400" />
                <span>Alternative Pathways</span>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {roadmap.alternativePathways.map((alt) => (
                  <div key={alt.title} className="glass-surface rounded-xl p-5 space-y-2">
                    <h4 className="text-sm font-semibold text-white">{alt.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{alt.description}</p>
                    <p className="text-xs text-slate-400">When to choose: {alt.whenToChoose}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <div className="glass-surface rounded-2xl p-10 text-center space-y-3">
          <Map className="w-8 h-8 text-blue-400 mx-auto" />
          <h3 className="text-base font-semibold text-white">No roadmap generated yet</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Click “Regenerate with AI” above to create a 6-month milestone plan for {profile.careerGoal || 'your career goal'}.
          </p>
        </div>
      )}
    </div>
  );
};
