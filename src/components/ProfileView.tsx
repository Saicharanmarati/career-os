import React, { useState } from 'react';
import { Check, Play, RotateCcw, Save } from 'lucide-react';
import { EDUCATION_STREAMS } from '../data/demoData';
import { EducationCategory, SkillProficiency, StudentProfile } from '../types';

interface ProfileViewProps {
  profile: StudentProfile;
  onSaveProfile: (updated: StudentProfile, regenerateIfGoalChanged: boolean) => Promise<void>;
  onResetToOnboarding: () => void;
  onLoadRahulDemo: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onSaveProfile,
  onResetToOnboarding,
  onLoadRahulDemo,
}) => {
  const [name, setName] = useState(profile.name);
  const [educationLevel, setEducationLevel] = useState<EducationCategory>(profile.educationLevel);
  const [yearOrGrade, setYearOrGrade] = useState(profile.yearOrGrade);
  const [stream, setStream] = useState(profile.stream);
  const [careerGoal, setCareerGoal] = useState(profile.careerGoal);
  const [weeklyHoursTarget, setWeeklyHoursTarget] = useState(profile.weeklyHoursTarget);
  const [skills, setSkills] = useState<SkillProficiency[]>(profile.skills);
  const [newSkill, setNewSkill] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const goalChanged = careerGoal.trim() !== profile.careerGoal;
    await onSaveProfile(
      {
        ...profile,
        name: name.trim() || profile.name,
        educationLevel,
        yearOrGrade: yearOrGrade.trim() || profile.yearOrGrade,
        stream,
        careerGoal: careerGoal.trim() || profile.careerGoal,
        weeklyHoursTarget,
        skills,
      },
      goalChanged
    );
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (!skills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
      setSkills((prev) => [...prev, { name: trimmed, level: 40 }]);
    }
    setNewSkill('');
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-400 mb-1">
            Student Settings & Preferences
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white">My Profile</h1>
          <p className="text-sm text-slate-400 mt-1">
            Update your education stage, skill levels, or career goal anytime. Changes persist automatically.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onLoadRahulDemo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 border border-slate-700/80 rounded-lg hover:bg-slate-800/70 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-blue-400" />
            <span>Load Rahul Demo</span>
          </button>
          <button
            type="button"
            onClick={onResetToOnboarding}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-300 border border-slate-800 rounded-lg hover:bg-slate-800/70 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restart Onboarding</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="glass-surface rounded-2xl p-6 space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Education Category
            </label>
            <select
              value={educationLevel}
              onChange={(e) => {
                const lvl = e.target.value as EducationCategory;
                setEducationLevel(lvl);
                setStream(EDUCATION_STREAMS[lvl][0]);
              }}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="Class 10">Class 10</option>
              <option value="Intermediate (Class 12)">Intermediate (Class 12)</option>
              <option value="College">College</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Current Year / Class
            </label>
            <input
              type="text"
              value={yearOrGrade}
              onChange={(e) => setYearOrGrade(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Academic Stream / Branch
            </label>
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white focus:outline-none focus:border-blue-500"
            >
              {(EDUCATION_STREAMS[educationLevel] || [stream]).map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Target Career Goal
            </label>
            <input
              type="text"
              value={careerGoal}
              onChange={(e) => setCareerGoal(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Weekly Study Goal ({weeklyHoursTarget} hrs/week)
            </label>
            <input
              type="range"
              min={4}
              max={30}
              value={weeklyHoursTarget}
              onChange={(e) => setWeeklyHoursTarget(Number(e.target.value))}
              className="w-full accent-blue-500 mt-2"
            />
          </div>
        </div>

        {/* Skills editor */}
        <div className="pt-4 border-t border-slate-800/80 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-white">Skills & Proficiency</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="Add skill..."
                className="px-3 py-1.5 text-xs rounded-lg bg-[#0B1120] border border-slate-700/80 text-white focus:outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={addSkill}
                className="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-white rounded-lg cursor-pointer"
              >
                Add
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="p-3 rounded-xl bg-[#0B1120]/80 border border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-100">{skill.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono tabular-nums text-blue-400">{skill.level}%</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSkills((prev) => prev.filter((s) => s.name !== skill.name))
                      }
                      className="text-slate-500 hover:text-rose-400 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={skill.level}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setSkills((prev) =>
                      prev.map((s) => (s.name === skill.name ? { ...s, level: val } : s))
                    );
                  }}
                  className="w-full accent-blue-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {savedNotice ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
              <Check className="w-4 h-4" />
              <span>Profile saved to workspace</span>
            </span>
          ) : (
            <span className="text-xs text-slate-400">
              Updating your career goal automatically refreshes AI recommendations.
            </span>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white brand-gradient-bg rounded-lg hover:opacity-95 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
};
