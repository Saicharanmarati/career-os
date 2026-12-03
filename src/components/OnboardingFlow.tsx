import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  Loader2,
  Play,
  SlidersHorizontal,
  Sparkles,
  User,
} from 'lucide-react';
import {
  CAREER_GOAL_SUGGESTIONS,
  COMMON_SKILLS,
  EDUCATION_STREAMS,
  INTEREST_OPTIONS,
  RAHUL_PROFILE,
} from '../data/demoData';
import { EducationCategory, SkillProficiency, StudentProfile } from '../types';

interface OnboardingFlowProps {
  initialProfile: StudentProfile;
  onComplete: (profile: StudentProfile) => Promise<void>;
  onLaunchRahulDemo: () => void;
  isGenerating: boolean;
  generationStage: string;
  errorMessage: string | null;
  onUseSampleFallback: (profile: StudentProfile) => void;
}

const EDUCATION_CARDS: Array<{
  level: EducationCategory;
  subtitle: string;
  defaultYear: string;
  description: string;
}> = [
  {
    level: 'Class 10',
    subtitle: 'School Student',
    defaultYear: 'Class 10 Completed',
    description: 'Explore streams (MPC, BiPC, Commerce, Arts), foundational skills, and early olympiads.',
  },
  {
    level: 'Intermediate (Class 12)',
    subtitle: 'Junior College / +2',
    defaultYear: 'Class 12 Completed',
    description: 'Choose degree paths, entrance priorities, and starter coding or domain portfolios.',
  },
  {
    level: 'College',
    subtitle: 'Undergraduate / Degree',
    defaultYear: 'B.Tech 2nd Year',
    description: 'Target high-growth roles, close skill gaps, ship portfolio projects, and win internships.',
  },
];

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  initialProfile,
  onComplete,
  onLaunchRahulDemo,
  isGenerating,
  generationStage,
  errorMessage,
  onUseSampleFallback,
}) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(initialProfile.name || '');
  const [educationLevel, setEducationLevel] = useState<EducationCategory>(
    initialProfile.educationLevel || 'College'
  );
  const [yearOrGrade, setYearOrGrade] = useState(initialProfile.yearOrGrade || 'B.Tech 2nd Year');
  const [stream, setStream] = useState(
    initialProfile.stream || EDUCATION_STREAMS['College'][0]
  );
  const [subjectsInput, setSubjectsInput] = useState(
    initialProfile.subjects.join(', ') || 'Data Structures, Mathematics, Programming'
  );
  const [interests, setInterests] = useState<string[]>(initialProfile.interests || []);
  const [skills, setSkills] = useState<SkillProficiency[]>(initialProfile.skills || []);
  const [customSkill, setCustomSkill] = useState('');
  const [careerGoal, setCareerGoal] = useState(initialProfile.careerGoal || '');
  const [notSureYet, setNotSureYet] = useState(initialProfile.notSureYet || false);
  const [weeklyHoursTarget, setWeeklyHoursTarget] = useState(initialProfile.weeklyHoursTarget || 10);

  const handleEducationSelect = (level: EducationCategory, defaultYear: string) => {
    setEducationLevel(level);
    setYearOrGrade(defaultYear);
    setStream(EDUCATION_STREAMS[level][0]);
  };

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleSkill = (skillName: string) => {
    setSkills((prev) => {
      const exists = prev.find((s) => s.name === skillName);
      if (exists) return prev.filter((s) => s.name !== skillName);
      return [...prev, { name: skillName, level: 45 }];
    });
  };

  const updateSkillLevel = (skillName: string, level: number) => {
    setSkills((prev) => prev.map((s) => (s.name === skillName ? { ...s, level } : s)));
  };

  const addCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!skills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
      setSkills((prev) => [...prev, { name: trimmed, level: 40 }]);
    }
    setCustomSkill('');
  };

  const prefillRahul = () => {
    setName(RAHUL_PROFILE.name);
    setEducationLevel(RAHUL_PROFILE.educationLevel);
    setYearOrGrade(RAHUL_PROFILE.yearOrGrade);
    setStream(RAHUL_PROFILE.stream);
    setSubjectsInput(RAHUL_PROFILE.subjects.join(', '));
    setInterests(RAHUL_PROFILE.interests);
    setSkills(RAHUL_PROFILE.skills);
    setCareerGoal(RAHUL_PROFILE.careerGoal);
    setNotSureYet(false);
    setWeeklyHoursTarget(RAHUL_PROFILE.weeklyHoursTarget);
    setStep(6);
  };

  const buildProfileObject = (): StudentProfile => ({
    ...initialProfile,
    name: name.trim() || 'Student',
    educationLevel,
    yearOrGrade: yearOrGrade.trim() || educationLevel,
    stream,
    subjects: subjectsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    interests: interests.length > 0 ? interests : ['Problem Solving'],
    skills,
    careerGoal: notSureYet ? 'Undecided (Exploring)' : careerGoal.trim() || 'Software & AI Explorer',
    notSureYet,
    onboarded: true,
    weeklyHoursTarget,
  });

  const canProceed = () => {
    if (step === 1) return name.trim().length >= 2;
    if (step === 2) return stream.trim().length > 0;
    if (step === 3) return interests.length > 0;
    if (step === 5) return notSureYet || careerGoal.trim().length >= 2;
    return true;
  };

  const stepsMeta = [
    { num: 1, label: 'Identity', icon: User },
    { num: 2, label: 'Academics', icon: BookOpen },
    { num: 3, label: 'Interests', icon: Compass },
    { num: 4, label: 'Skills', icon: SlidersHorizontal },
    { num: 5, label: 'Career Goal', icon: Briefcase },
    { num: 6, label: 'Launch AI', icon: Cpu },
  ];

  return (
    <div className="min-h-screen bg-[#080C16] text-slate-100 flex flex-col">
      {/* Subtle top bar */}
      <header className="border-b border-slate-800/80 px-6 py-4 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg brand-gradient-bg flex items-center justify-center shadow-sm">
            <Compass className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
            CareerPilot AI
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prefillRahul}
            className="px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white border border-slate-700/80 rounded-lg hover:bg-slate-800/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Prefill Rahul Demo
          </button>
          <button
            type="button"
            onClick={onLaunchRahulDemo}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white brand-gradient-bg rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Launch Instant Demo</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-4xl">
          {/* Header Intro */}
          <div className="mb-8">
            <p className="text-xs font-medium text-blue-400 mb-2">
              Step {step} of 6 · Personalised Career Setup
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-white">
              Discover your potential. Build your skills. Shape your future.
            </h1>
          </div>

          {/* Step Progress Rail */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-8">
            {stepsMeta.map((s) => {
              const Icon = s.icon;
              const active = step === s.num;
              const done = step > s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => {
                    if (s.num < step && !isGenerating) setStep(s.num);
                  }}
                  disabled={s.num > step || isGenerating}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left transition-colors ${
                    active
                      ? 'bg-blue-600/15 border-blue-500/50 text-white'
                      : done
                      ? 'bg-slate-900/80 border-slate-700/70 text-slate-200 hover:border-slate-600 cursor-pointer'
                      : 'bg-slate-900/40 border-slate-800/70 text-slate-500'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-mono shrink-0 ${
                      done
                        ? 'bg-blue-500/20 text-blue-300'
                        : active
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    {done ? <Check className="w-3 h-3" /> : <Icon className="w-3 h-3" />}
                  </span>
                  <span className="text-xs font-medium truncate">{s.label}</span>
                </button>
              );
            })}
          </div>

          {/* Step Card Container */}
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-white mb-1">
                    Tell us who you are
                  </h2>
                  <p className="text-sm text-slate-400">
                    CareerPilot adapts every roadmap, project, and opportunity to your current academic stage.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Rahul"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Current Year or Class
                    </label>
                    <input
                      type="text"
                      value={yearOrGrade}
                      onChange={(e) => setYearOrGrade(e.target.value)}
                      placeholder="e.g., B.Tech 2nd Year or Class 12"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-3">
                    Education Category
                  </label>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {EDUCATION_CARDS.map((card) => {
                      const selected = educationLevel === card.level;
                      return (
                        <button
                          key={card.level}
                          type="button"
                          onClick={() => handleEducationSelect(card.level, card.defaultYear)}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            selected
                              ? 'bg-blue-600/15 border-blue-500 text-white'
                              : 'bg-[#0B1120]/80 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <GraduationCap
                              className={`w-5 h-5 ${selected ? 'text-blue-400' : 'text-slate-400'}`}
                            />
                            {selected && <Check className="w-4 h-4 text-blue-400" />}
                          </div>
                          <div className="font-semibold text-sm text-white">{card.level}</div>
                          <div className="text-xs text-slate-400 mt-0.5">{card.subtitle}</div>
                          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                            {card.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-white mb-1">
                    Academic stream & favourite subjects
                  </h2>
                  <p className="text-sm text-slate-400">
                    Select the stream or branch closest to your studies in {educationLevel}.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {(EDUCATION_STREAMS[educationLevel] || []).map((option) => {
                    const selected = stream === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setStream(option)}
                        className={`px-4 py-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-blue-600/15 border-blue-500 text-white'
                            : 'bg-[#0B1120]/80 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span className="text-sm font-medium">{option}</span>
                        {selected && <Check className="w-4 h-4 text-blue-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Key Subjects (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={subjectsInput}
                      onChange={(e) => setSubjectsInput(e.target.value)}
                      placeholder="e.g., Data Structures, Mathematics, Python"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Weekly Learning Commitment ({weeklyHoursTarget} hrs/week)
                    </label>
                    <input
                      type="range"
                      min={4}
                      max={25}
                      value={weeklyHoursTarget}
                      onChange={(e) => setWeeklyHoursTarget(Number(e.target.value))}
                      className="w-full accent-blue-500 mt-2"
                    />
                    <div className="flex justify-between text-xs text-slate-500 font-mono mt-1">
                      <span>4 hrs</span>
                      <span>12 hrs</span>
                      <span>25 hrs</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-white mb-1">
                    What sparks your curiosity?
                  </h2>
                  <p className="text-sm text-slate-400">
                    Pick all areas you enjoy exploring. This shapes career matches and project ideas.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {INTEREST_OPTIONS.map((item) => {
                    const selected = interests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleInterest(item)}
                        className={`p-3.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-violet-600/15 border-violet-500 text-white'
                            : 'bg-[#0B1120]/80 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span className="text-sm font-medium">{item}</span>
                        {selected && <Check className="w-4 h-4 text-violet-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-white mb-1">
                    Select skills you already know
                  </h2>
                  <p className="text-sm text-slate-400">
                    Even beginner familiarity counts. Adjust comfort levels so AI calculates accurate skill gaps.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {COMMON_SKILLS.map((skillName) => {
                    const active = skills.some((s) => s.name === skillName);
                    return (
                      <button
                        key={skillName}
                        type="button"
                        onClick={() => toggleSkill(skillName)}
                        className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-blue-600/20 border-blue-500 text-blue-200'
                            : 'bg-[#0B1120] border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {active ? `✓ ${skillName}` : `+ ${skillName}`}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomSkill();
                      }
                    }}
                    placeholder="Add another skill (e.g., Robotics, Video Editing, Statistics)"
                    className="flex-1 px-4 py-2 text-sm rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={addCustomSkill}
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Add Skill
                  </button>
                </div>

                {skills.length > 0 && (
                  <div className="pt-2 border-t border-slate-800/80 space-y-3">
                    <p className="text-xs font-medium text-slate-400">
                      Self-assessed comfort level ({skills.length} selected)
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {skills.map((s) => (
                        <div
                          key={s.name}
                          className="p-3 rounded-lg bg-[#0B1120]/80 border border-slate-800 flex flex-col gap-2"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-200">{s.name}</span>
                            <span className="font-mono tabular-nums text-blue-400">
                              {s.level}%
                            </span>
                          </div>
                          <input
                            type="range"
                            min={10}
                            max={100}
                            step={5}
                            value={s.level}
                            onChange={(e) => updateSkillLevel(s.name, Number(e.target.value))}
                            className="w-full accent-blue-500"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-white mb-1">
                    What career goal are you exploring?
                  </h2>
                  <p className="text-sm text-slate-400">
                    Pick a target role, enter your own, or choose “I’m not sure yet” to start with AI Career Discovery.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setNotSureYet(!notSureYet);
                    if (!notSureYet) setCareerGoal('');
                  }}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    notSureYet
                      ? 'bg-violet-600/20 border-violet-500 text-white'
                      : 'bg-[#0B1120]/80 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-white">
                      I’m not sure yet — help me discover my best career
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      We’ll launch the AI Career Discovery assessment immediately after setup.
                    </div>
                  </div>
                  {notSureYet && <Check className="w-5 h-5 text-violet-400 shrink-0" />}
                </button>

                {!notSureYet && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Target Career Goal
                      </label>
                      <input
                        type="text"
                        value={careerGoal}
                        onChange={(e) => setCareerGoal(e.target.value)}
                        placeholder="e.g., AI Engineer, Product Designer, Data Scientist"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#0B1120] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {CAREER_GOAL_SUGGESTIONS.map((goal) => {
                        const selected = careerGoal === goal;
                        return (
                          <button
                            key={goal}
                            type="button"
                            onClick={() => setCareerGoal(goal)}
                            className={`px-3 py-2.5 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${
                              selected
                                ? 'bg-blue-600/20 border-blue-500 text-white'
                                : 'bg-[#0B1120]/80 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            {goal}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            )}

            {step === 6 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-white mb-1">
                    Ready to build your AI Career Workspace
                  </h2>
                  <p className="text-sm text-slate-400">
                    Review your profile summary. Gemini AI will generate your personalised roadmap, skill-gap diagnostic, project ideas, and Next Best Step.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 bg-[#0B1120]/90 border border-slate-800 rounded-xl p-5">
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Student</span>
                      <span className="font-medium text-white">{name || 'Student'}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Stage</span>
                      <span className="font-medium text-white">
                        {educationLevel} · {yearOrGrade}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Stream</span>
                      <span className="font-medium text-white text-right">{stream}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Goal</span>
                      <span className="font-medium text-blue-400">
                        {notSureYet ? 'Discovering with AI' : careerGoal}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2.5 text-sm sm:border-l sm:border-slate-800 sm:pl-5">
                    <div>
                      <span className="text-slate-400 block mb-1">Interests</span>
                      <span className="text-slate-200 text-xs leading-relaxed">
                        {interests.join(' · ') || 'Exploring'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-1">Existing Skills</span>
                      <span className="text-slate-200 text-xs font-mono leading-relaxed">
                        {skills.length > 0
                          ? skills.map((s) => `${s.name} (${s.level}%)`).join(' · ')
                          : 'Starting from scratch'}
                      </span>
                    </div>
                  </div>
                </div>

                {isGenerating && (
                  <div className="p-4 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center gap-3">
                    <Loader2 className="w-5 h-5 text-blue-400 animate-spin shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-white">
                        Personalising CareerPilot AI for {name || 'you'}...
                      </div>
                      <div className="text-xs text-blue-300 mt-0.5">{generationStage}</div>
                    </div>
                  </div>
                )}

                {errorMessage && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 space-y-3">
                    <p className="text-sm text-amber-200">{errorMessage}</p>
                    <button
                      type="button"
                      onClick={() => onUseSampleFallback(buildProfileObject())}
                      className="px-4 py-2 text-xs font-medium bg-amber-500/20 hover:bg-amber-500/30 text-amber-100 rounded-lg border border-amber-500/40 transition-colors cursor-pointer"
                    >
                      Continue with Curated Sample Roadmap & Demo Data
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Footer Controls */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1 || isGenerating}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white disabled:opacity-40 rounded-lg hover:bg-slate-800/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              {step < 6 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(6, s + 1))}
                  disabled={!canProceed()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white brand-gradient-bg disabled:opacity-40 rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onComplete(buildProfileObject())}
                  disabled={isGenerating}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white brand-gradient-bg disabled:opacity-60 rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Generating Workspace...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate My AI Career Plan</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
