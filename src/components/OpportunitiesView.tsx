import React, { useState } from 'react';
import {
  Bookmark,
  ExternalLink,
  Search,
} from 'lucide-react';
import { OpportunityCategory, OpportunityItem, StudentProfile } from '../types';

interface OpportunitiesViewProps {
  profile: StudentProfile;
  opportunities: OpportunityItem[];
  onToggleSave: (id: string) => void;
}

const CATEGORIES: Array<'All' | OpportunityCategory> = [
  'All',
  'Hackathon',
  'Buildathon',
  'Internship',
  'Coding Competition',
  'Scholarship',
  'Workshop',
];

export const OpportunitiesView: React.FC<OpportunitiesViewProps> = ({
  profile,
  opportunities,
  onToggleSave,
}) => {
  const [category, setCategory] = useState<'All' | OpportunityCategory>('All');
  const [onlyMyStage, setOnlyMyStage] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = opportunities.filter((opp) => {
    const matchesCat = category === 'All' || opp.category === category;
    const matchesStage = !onlyMyStage || opp.targetEducation.includes(profile.educationLevel);
    const matchesSaved = !onlySaved || opp.saved;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      opp.title.toLowerCase().includes(q) ||
      opp.organizer.toLowerCase().includes(q) ||
      opp.skillsMatched.some((s) => s.toLowerCase().includes(q));
    return matchesCat && matchesStage && matchesSaved && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-400 mb-1">
            Module 4 · Opportunity Discovery
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white">
            Hackathons, Internships & Scholarships
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Curated opportunities for {profile.educationLevel} students. Sample listings are clearly labeled as sample data; verified community portals link directly to official directories.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlyMyStage((v) => !v)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              onlyMyStage
                ? 'bg-blue-600/20 border-blue-500 text-blue-200'
                : 'bg-[#0F172A] border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            Eligible for {profile.educationLevel}
          </button>
          <button
            type="button"
            onClick={() => setOnlySaved((v) => !v)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              onlySaved
                ? 'bg-violet-600/20 border-violet-500 text-violet-200'
                : 'bg-[#0F172A] border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            Saved ({opportunities.filter((o) => o.saved).length})
          </button>
        </div>
      </div>

      {/* Search & Categories */}
      <div className="space-y-3">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hackathons, skills, or organizers..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-lg bg-[#0B1120] border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-[#0F172A] border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Opportunities List */}
      {filtered.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((opp) => (
            <article
              key={opp.id}
              className="glass-surface rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs text-slate-400">
                    <span className="text-blue-400 font-medium">{opp.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{opp.mode}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{opp.isSampleListing ? 'Sample Data' : 'Verified Platform'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSave(opp.id)}
                    aria-label={opp.saved ? 'Remove bookmark' : 'Save opportunity'}
                    className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                      opp.saved
                        ? 'bg-violet-600/20 border-violet-500/50 text-violet-300'
                        : 'border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">{opp.title}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">{opp.organizer}</p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{opp.description}</p>

                <div className="space-y-1 text-xs pt-2 border-t border-slate-800/80">
                  <div>
                    <span className="text-slate-400">Eligibility: </span>
                    <span className="text-slate-200">{opp.eligibility}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Relevant Skills: </span>
                    <span className="text-slate-200">{opp.skillsMatched.join(' · ')}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <span className="text-xs font-mono tabular-nums text-amber-400">
                  Deadline: {opp.deadline}
                </span>
                <a
                  href={opp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{opp.isSampleListing ? 'Explore Directory' : 'View & Register'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="glass-surface rounded-2xl p-10 text-center text-sm text-slate-400">
          No opportunities match your current filters.
        </div>
      )}
    </div>
  );
};
