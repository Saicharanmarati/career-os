import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  CalendarClock,
  CheckCircle2,
  Circle,
  Compass,
  Loader2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AppState, NavTab } from '../types';

interface DashboardViewProps {
  state: AppState;
  roadmapPercentage: number;
  completedTasksCount: number;
  totalTasksCount: number;
  onToggleRoadmapTask: (milestoneId: string, taskId: string) => void;
  onNavigate: (tab: NavTab) => void;
  onRefreshNextBestStep: () => Promise<void>;
  isRefreshingNextStep: boolean;
  nextStepError: string | null;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  roadmapPercentage,
  completedTasksCount,
  totalTasksCount,
  onToggleRoadmapTask,
  onNavigate,
  onRefreshNextBestStep,
  isRefreshingNextStep,
  nextStepError,
}) => {
  const [showWeeklyPlan, setShowWeeklyPlan] = useState(true);
  const { profile, roadmap, projects, opportunities, nextBestStep, weeklyProgress } = state;

  const avgSkill =
    profile.skills.length > 0
      ? Math.round(profile.skills.reduce((sum, s) => sum + s.level, 0) / profile.skills.length)
      : 0;
  const skillTier = avgSkill >= 75 ? 'Advanced' : avgSkill >= 45 ? 'Intermediate' : 'Beginner';
  const skillsMastered = profile.skills.filter((s) => s.level >= 60).length;
  const projectsCompleted = projects.filter((p) => p.status === 'Completed').length;

  // Gather next 4 upcoming tasks from roadmap
  const todaysTasks: Array<{ milestoneId: string; milestoneTitle: string; taskId: string; title: string; hours: number; completed: boolean }> = [];
  if (roadmap) {
    for (const ms of roadmap.milestones) {
      for (const t of ms.tasks) {
        if (todaysTasks.length < 5) {
          todaysTasks.push({
            milestoneId: ms.id,
            milestoneTitle: ms.title,
            taskId: t.id,
            title: t.title,
            hours: t.estimatedHours,
            completed: t.completed,
          });
        }
      }
    }
  }

  const upcomingDeadlines = opportunities.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-400 mb-1">
            {profile.educationLevel} · {profile.yearOrGrade} · {profile.stream}
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white">
            Welcome back, {profile.name}!
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('mentor')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-200 border border-slate-700/80 rounded-lg hover:bg-slate-800/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Bot className="w-3.5 h-3.5 text-violet-400" />
            <span>Ask AI Mentor</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('roadmap')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white brand-gradient-bg rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Roadmap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SIGNATURE FEATURE: NEXT BEST STEP – AI CAREER NAVIGATOR */}
      <section className="glass-surface-elevated rounded-2xl p-6 sm:p-7 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-blue-300 font-medium">
              <Compass className="w-4 h-4 text-blue-400" />
              <span>Next Best Step — AI Career Navigator</span>
              {nextBestStep?.isSampleData && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-400">Sample Demo Plan</span>
                </>
              )}
            </div>

            {nextBestStep ? (
              <>
                <h2 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                  {nextBestStep.headline}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {nextBestStep.rationale}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                  <span>Focus Skill: {nextBestStep.prioritySkill}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{nextBestStep.estimatedTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Based on {completedTasksCount}/{totalTasksCount} roadmap tasks completed
                  </span>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-white">
                  Generate your personalised Next Best Step
                </h2>
                <p className="text-sm text-slate-400">
                  Let CareerPilot AI analyze your profile, skills, and roadmap to pinpoint the single highest-impact action right now.
                </p>
              </div>
            )}

            {nextStepError && (
              <p className="text-xs text-amber-300">{nextStepError}</p>
            )}
          </div>

          <div className="flex flex-wrap lg:flex-col items-stretch sm:items-end gap-2.5 shrink-0">
            {nextBestStep && (
              <button
                type="button"
                onClick={() => onNavigate(nextBestStep.targetTab)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white brand-gradient-bg rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{nextBestStep.actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onRefreshNextBestStep}
              disabled={isRefreshingNextStep}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white border border-slate-700/80 rounded-lg hover:bg-slate-800/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {isRefreshingNextStep ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
              <span>{isRefreshingNextStep ? 'Recalculating...' : 'Recalculate with AI'}</span>
            </button>
          </div>
        </div>

        {/* Weekly Action Plan Drawer */}
        {nextBestStep?.weeklyPlan && nextBestStep.weeklyPlan.length > 0 && (
          <div className="mt-6 pt-5 border-t border-slate-800/90">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-slate-300">
                AI Weekly Action Plan
              </span>
              <button
                type="button"
                onClick={() => setShowWeeklyPlan((v) => !v)}
                className="text-xs text-blue-400 hover:text-blue-300 cursor-pointer"
              >
                {showWeeklyPlan ? 'Hide schedule' : 'Show schedule'}
              </button>
            </div>
            {showWeeklyPlan && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {nextBestStep.weeklyPlan.map((step, idx) => (
                  <div
                    key={`${step.day}-${idx}`}
                    className="p-3.5 rounded-xl bg-[#090F1E]/90 border border-slate-800/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-blue-400">
                      <span>{step.day}</span>
                      <span>{step.duration}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-100 leading-relaxed">
                      {step.task}
                    </p>
                    <p className="text-xs text-slate-400 leading-snug">
                      Outcome: {step.outcome}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Career Overview Metrics Grid */}
      <section aria-label="Career Overview">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
          <div className="glass-surface rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400">Career Goal</div>
            <div className="text-base font-semibold text-white truncate" title={profile.careerGoal}>
              {profile.careerGoal || 'Undecided'}
            </div>
          </div>

          <div className="glass-surface rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400">Skill Level</div>
            <div className="text-base font-semibold text-white tabular-nums">
              {skillTier} · {avgSkill}%
            </div>
          </div>

          <div className="glass-surface rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400">Roadmap Progress</div>
            <div className="text-base font-semibold text-blue-400 font-mono tabular-nums">
              {roadmapPercentage}%
            </div>
          </div>

          <div className="glass-surface rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400">Skills Mastered</div>
            <div className="text-base font-semibold text-white font-mono tabular-nums">
              {skillsMastered} / {Math.max(profile.skills.length, 1)}
            </div>
          </div>

          <div className="glass-surface rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400">Projects Completed</div>
            <div className="text-base font-semibold text-white font-mono tabular-nums">
              {projectsCompleted} / {projects.length}
            </div>
          </div>

          <div className="glass-surface rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400">Opportunities</div>
            <div className="text-base font-semibold text-white font-mono tabular-nums">
              {opportunities.length} Found
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Interactive Workspace */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Today's Learning Tasks + AI Mentor Note */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-surface rounded-2xl p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-base font-semibold text-white">Today’s Learning Tasks</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Check off milestones as you progress — updates your roadmap and Next Best Step.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('roadmap')}
                className="text-xs font-medium text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                View all →
              </button>
            </div>

            {todaysTasks.length > 0 ? (
              <div className="divide-y divide-slate-800/70">
                {todaysTasks.map((task) => (
                  <button
                    key={task.taskId}
                    type="button"
                    onClick={() => onToggleRoadmapTask(task.milestoneId, task.taskId)}
                    className="w-full py-3 flex items-start justify-between gap-3 text-left hover:bg-slate-800/30 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      {task.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                      )}
                      <div>
                        <div
                          className={`text-sm font-medium ${
                            task.completed ? 'line-through text-slate-500' : 'text-slate-100'
                          }`}
                        >
                          {task.title}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5">
                          {task.milestoneTitle}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                      {task.hours}h
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center space-y-3">
                <p className="text-sm text-slate-400">
                  No roadmap tasks generated yet. Build your career roadmap to start tracking daily progress.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('discover')}
                  className="px-4 py-2 text-xs font-medium text-white brand-gradient-bg rounded-lg cursor-pointer"
                >
                  Start Career Discovery
                </button>
              </div>
            )}
          </div>

          {/* AI Mentor Quick Insight */}
          <div className="glass-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-medium text-violet-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Mentor Suggestion</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {state.mentorHistory.length > 0
                  ? state.mentorHistory[state.mentorHistory.length - 1].content.slice(0, 175) +
                    (state.mentorHistory[state.mentorHistory.length - 1].content.length > 175 ? '...' : '')
                  : `Keep momentum on ${profile.careerGoal || 'your career plan'} by dedicating ${profile.weeklyHoursTarget} hours this week to hands-on practice.`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('mentor')}
              className="px-4 py-2 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              Chat with Mentor
            </button>
          </div>
        </div>

        {/* Right: Weekly Progress Chart & Deadlines */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-surface rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-white">Weekly Learning Momentum</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Hours logged vs target ({profile.weeklyHoursTarget} hrs/wk)
                </p>
              </div>
              <span className="text-xs font-mono tabular-nums text-blue-400">
                {weeklyProgress.reduce((a, b) => a + b.hours, 0).toFixed(1)} hrs total
              </span>
            </div>

            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyProgress} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="hoursFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                  <XAxis dataKey="week" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderColor: 'rgba(148,163,184,0.2)',
                      borderRadius: '10px',
                      fontSize: '12px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="hours"
                    name="Study Hours"
                    stroke="#60A5FA"
                    strokeWidth={2}
                    fill="url(#hoursFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-surface rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CalendarClock className="w-4 h-4 text-blue-400" />
                <h3 className="text-base font-semibold text-white">Upcoming Deadlines</h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('opportunities')}
                className="text-xs font-medium text-blue-400 hover:text-blue-300 cursor-pointer"
              >
                Explore all →
              </button>
            </div>

            <div className="divide-y divide-slate-800/70">
              {upcomingDeadlines.map((opp) => (
                <div key={opp.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-slate-100 truncate">
                      {opp.title}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-amber-400 shrink-0">
                      {opp.deadline}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400">
                    {opp.category} · {opp.mode} · {opp.organizer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
