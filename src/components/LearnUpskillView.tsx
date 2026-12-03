import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  Loader2,
  RefreshCw,
  Search,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SkillGapResult, StudentProfile } from '../types';

interface LearnUpskillViewProps {
  profile: StudentProfile;
  skillGap: SkillGapResult | null;
  completedResourceIds: string[];
  onToggleResource: (resourceId: string) => void;
  onRefreshSkillGap: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const RESOURCE_CATEGORIES = [
  'All',
  'Free Course',
  'YouTube',
  'Documentation',
  'Practice Platform',
  'Coding Challenge',
  'Certification',
];

export const LearnUpskillView: React.FC<LearnUpskillViewProps> = ({
  profile,
  skillGap,
  completedResourceIds,
  onToggleResource,
  onRefreshSkillGap,
  isLoading,
  error,
}) => {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources =
    skillGap?.resources.filter((res) => {
      const matchesCat =
        categoryFilter === 'All' ||
        res.category.toLowerCase() === categoryFilter.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        res.title.toLowerCase().includes(q) ||
        res.skillCovered.toLowerCase().includes(q) ||
        res.provider.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    }) ?? [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-400 mb-1">
            Module 3 · AI Learning Assistant
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white">
            Skill-Gap Analysis & Learning Resources
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Comparing your current proficiency against {profile.careerGoal || 'target career'} benchmarks to recommend what to learn next.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefreshSkillGap}
          disabled={isLoading}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white brand-gradient-bg rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {isLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <RefreshCw className="w-3.5 h-3.5" />
          )}
          <span>{isLoading ? 'Analysing Gaps...' : 'Re-analyse Skill Gaps'}</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 text-xs text-amber-200">
          {error}
        </div>
      )}

      {skillGap ? (
        <>
          {/* Skill Gap Visualization & Breakdown */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 glass-surface rounded-2xl p-6 space-y-4">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Current vs Target Proficiency
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Next Priority Focus: <span className="text-blue-400 font-medium">{skillGap.nextSkillFocus}</span>
                </p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={skillGap.skillGaps}
                    layout="vertical"
                    margin={{ top: 4, right: 16, left: 10, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                    <XAxis type="number" domain={[0, 100]} stroke="#64748B" fontSize={11} />
                    <YAxis
                      type="category"
                      dataKey="skill"
                      width={130}
                      stroke="#94A3B8"
                      fontSize={11}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0F172A',
                        borderColor: 'rgba(148,163,184,0.2)',
                        borderRadius: '10px',
                        fontSize: '12px',
                        color: '#F8FAFC',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="currentLevel" name="Current %" fill="#3B82F6" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="targetLevel" name="Target %" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-6 glass-surface rounded-2xl p-6 space-y-4">
              <div>
                <h2 className="text-base font-semibold text-white">Actionable Gap Diagnostics</h2>
                <p className="text-xs text-slate-400 mt-0.5">{skillGap.summary}</p>
              </div>

              <div className="divide-y divide-slate-800/70">
                {skillGap.skillGaps.map((item) => {
                  const gap = Math.max(0, item.targetLevel - item.currentLevel);
                  return (
                    <div key={item.skill} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-white">{item.skill}</span>
                        <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                          <span
                            className={
                              item.priority === 'High'
                                ? 'text-amber-400'
                                : item.priority === 'Medium'
                                ? 'text-blue-400'
                                : 'text-slate-400'
                            }
                          >
                            {item.priority} Priority
                          </span>
                          <span className="text-slate-500">·</span>
                          <span className="text-slate-300">
                            {item.currentLevel}% / {item.targetLevel}% ({gap > 0 ? `-${gap}%` : 'Ready'})
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {item.recommendation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Learning Resources Directory */}
          <section className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-white">
                Recommended Learning Resources
              </h2>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search skill, course, or provider..."
                  className="w-full pl-9 pr-3.5 py-2 text-xs rounded-lg bg-[#0B1120] border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {RESOURCE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#0F172A] border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredResources.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredResources.map((res) => {
                  const done = completedResourceIds.includes(res.id);
                  return (
                    <article
                      key={res.id}
                      className="glass-surface rounded-2xl p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="text-xs text-slate-400">
                          {res.category} · {res.provider} · {res.duration}
                        </div>
                        <h3 className="text-base font-semibold text-white leading-snug">
                          {res.title}
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {res.whyRecommended}
                        </p>
                        <div className="text-xs text-blue-400">
                          Covers: {res.skillCovered} · {res.difficulty}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onToggleResource(res.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                        >
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-500" />
                          )}
                          <span>{done ? 'Completed' : 'Mark Done'}</span>
                        </button>

                        <a
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0"
                        >
                          <span>Open Resource</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="glass-surface rounded-xl p-8 text-center text-sm text-slate-400">
                No learning resources match your current filter. Try clearing the search or switching category.
              </div>
            )}
          </section>
        </>
      ) : (
        <div className="glass-surface rounded-2xl p-10 text-center space-y-3">
          <BookOpen className="w-8 h-8 text-blue-400 mx-auto" />
          <h3 className="text-base font-semibold text-white">No skill-gap analysis yet</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Click “Re-analyse Skill Gaps” to compare your current skills with {profile.careerGoal || 'your career goal'}.
          </p>
        </div>
      )}
    </div>
  );
};
