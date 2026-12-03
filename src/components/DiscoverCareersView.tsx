import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { CareerAssessment, CareerDiscoveryResult, StudentProfile } from '../types';

interface DiscoverCareersViewProps {
  profile: StudentProfile;
  assessment: CareerAssessment;
  discoveryResult: CareerDiscoveryResult | null;
  onRunDiscovery: (assessment: CareerAssessment) => Promise<void>;
  onSelectCareerGoal: (careerTitle: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export const DiscoverCareersView: React.FC<DiscoverCareersViewProps> = ({
  profile,
  assessment: initialAssessment,
  discoveryResult,
  onRunDiscovery,
  onSelectCareerGoal,
  isLoading,
  error,
}) => {
  const [form, setForm] = useState<CareerAssessment>(initialAssessment);
  const [selectingCareer, setSelectingCareer] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onRunDiscovery(form);
  };

  const handleChooseGoal = async (title: string) => {
    setSelectingCareer(title);
    await onSelectCareerGoal(title);
    setSelectingCareer(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium text-blue-400 mb-1">
          Module 1 · AI Career Discovery
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-white">
          Interactive Career Assessment
        </h1>
        <p className="text-sm text-slate-400 mt-1 max-w-2xl">
          Share your interests, favourite subjects, strengths, and work preferences. Gemini AI analyses your {profile.educationLevel} profile to recommend your top 5 career paths.
        </p>
      </div>

      {/* Assessment Form */}
      <form onSubmit={handleSubmit} className="glass-surface rounded-2xl p-6 space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Interests & Hobbies
            </label>
            <textarea
              rows={2}
              value={form.hobbies}
              onChange={(e) => setForm({ ...form, hobbies: e.target.value })}
              placeholder="e.g., Building small scripts, solving puzzles, sketching UI ideas"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Favourite Subjects
            </label>
            <textarea
              rows={2}
              value={form.favouriteSubjects}
              onChange={(e) => setForm({ ...form, favouriteSubjects: e.target.value })}
              placeholder="e.g., Mathematics, Computer Science, Physics"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Personal Strengths
            </label>
            <input
              type="text"
              value={form.strengths}
              onChange={(e) => setForm({ ...form, strengths: e.target.value })}
              placeholder="e.g., Analytical thinking, patience debugging, teamwork"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Weaknesses or Areas to Improve
            </label>
            <input
              type="text"
              value={form.weaknesses}
              onChange={(e) => setForm({ ...form, weaknesses: e.target.value })}
              placeholder="e.g., Public speaking, advanced calculus, consistency"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Preferred Working Environment
            </label>
            <select
              value={form.workEnvironment}
              onChange={(e) => setForm({ ...form, workEnvironment: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white focus:outline-none focus:border-blue-500"
            >
              <option>Collaborative product engineering teams solving technical real-world problems</option>
              <option>Research lab or academic innovation environment</option>
              <option>Fast-paced startup building consumer products</option>
              <option>Creative studio combining design, storytelling, and technology</option>
              <option>Independent / remote analytical consulting</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Technical vs Creative Balance
            </label>
            <select
              value={form.technicalVsCreative}
              onChange={(e) => setForm({ ...form, technicalVsCreative: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white focus:outline-none focus:border-blue-500"
            >
              <option>80% Technical & Algorithmic / 20% Product Design</option>
              <option>Balanced 50% Technical / 50% Creative</option>
              <option>75% Creative & Visual / 25% Technical</option>
              <option>90% Deep Engineering & Research</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Career Ambitions (What kind of impact do you want to make?)
          </label>
          <input
            type="text"
            value={form.ambitions}
            onChange={(e) => setForm({ ...form, ambitions: e.target.value })}
            placeholder="e.g., Build AI products, land a top tech internship, or launch a SaaS startup"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-400">
            Analysing for {profile.name} ({profile.yearOrGrade} · {profile.stream})
          </p>
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white brand-gradient-bg rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analysing Career Matches...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Analyse & Recommend Top 5 Careers</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/40 text-xs text-amber-200">
            {error}
          </div>
        )}
      </form>

      {/* Recommendations */}
      {discoveryResult ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Top 5 Recommended Career Paths
              </h2>
              <p className="text-sm text-slate-400 mt-0.5">{discoveryResult.summary}</p>
            </div>
            {discoveryResult.isSampleData && (
              <span className="text-xs text-slate-400 font-mono">
                Sample Discovery Analysis
              </span>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {discoveryResult.recommendations.map((rec, index) => {
              const isCurrentGoal =
                profile.careerGoal.toLowerCase() === rec.title.toLowerCase();
              return (
                <article
                  key={rec.id || rec.title}
                  className="glass-surface rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-mono text-slate-400 mb-1">
                          0{index + 1}. {rec.typicalTimeline}
                        </div>
                        <h3 className="text-xl font-semibold text-white">{rec.title}</h3>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-lg font-semibold font-mono tabular-nums text-blue-400">
                          {rec.matchPercentage}%
                        </div>
                        <div className="text-xs text-slate-400">Fit</div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {rec.whyItMatches}
                    </p>

                    <div className="space-y-2.5 pt-2 border-t border-slate-800/80 text-xs">
                      <div>
                        <span className="font-medium text-slate-200">Required Qualifications: </span>
                        <span className="text-slate-400">
                          {rec.requiredQualifications.join(' · ')}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-slate-200">Expected Skills: </span>
                        <span className="text-slate-300">
                          {rec.expectedSkills.join(' · ')}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-slate-200">Future Opportunities: </span>
                        <span className="text-slate-400">{rec.futureOpportunities}</span>
                      </div>
                      <div>
                        <span className="font-medium text-slate-200">Alternative Options: </span>
                        <span className="text-slate-400">
                          {rec.alternativeOptions.join(' · ')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    {isCurrentGoal ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                        <Check className="w-4 h-4" />
                        <span>Active Career Goal</span>
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">
                        Switch goal & regenerate roadmap
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={selectingCareer === rec.title}
                      onClick={() => handleChooseGoal(rec.title)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isCurrentGoal
                          ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                          : 'brand-gradient-bg text-white hover:opacity-95'
                      }`}
                    >
                      {selectingCareer === rec.title ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Building Roadmap...</span>
                        </>
                      ) : (
                        <>
                          <span>{isCurrentGoal ? 'View Roadmap' : 'Choose & Build Roadmap'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        <div className="glass-surface rounded-2xl p-10 text-center space-y-3">
          <Compass className="w-8 h-8 text-blue-400 mx-auto" />
          <h3 className="text-base font-semibold text-white">Ready to discover your best-fit careers</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Fill out the quick assessment above and click “Analyse & Recommend Top 5 Careers” to unlock personalised career cards.
          </p>
        </div>
      )}
    </div>
  );
};
