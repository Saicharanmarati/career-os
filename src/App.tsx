import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Play, Sparkles } from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { DiscoverCareersView } from './components/DiscoverCareersView';
import { LearnUpskillView } from './components/LearnUpskillView';
import { MentorView } from './components/MentorView';
import { OnboardingFlow } from './components/OnboardingFlow';
import { OpportunitiesView } from './components/OpportunitiesView';
import { ProfileView } from './components/ProfileView';
import { ProjectsView } from './components/ProjectsView';
import { RoadmapView } from './components/RoadmapView';
import { MobileHeaderButton, Sidebar } from './components/Sidebar';
import {
  createBlankState,
  createRahulDemoState,
  RAHUL_DISCOVERY,
  RAHUL_NEXT_BEST_STEP,
  RAHUL_PROJECTS,
  RAHUL_ROADMAP,
  RAHUL_SKILL_GAP,
} from './data/demoData';
import {
  AiServiceError,
  fetchCareerDiscovery,
  fetchCareerRoadmap,
  fetchNextBestStep,
  fetchProjectIdeas,
  fetchSkillGapAnalysis,
  sendMentorMessage,
} from './services/aiService';
import { AppState, CareerAssessment, MentorMessage, NavTab, StudentProfile } from './types';

const STORAGE_KEY = 'careerpilot_ai_workspace_v1';

const TAB_LABELS: Record<NavTab, string> = {
  dashboard: 'Dashboard',
  discover: 'Discover Careers',
  roadmap: 'My Roadmap',
  learn: 'Learn & Upskill',
  projects: 'Projects',
  opportunities: 'Opportunities',
  mentor: 'AI Career Mentor',
  profile: 'My Profile',
};

function loadSavedState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed && parsed.profile) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return createBlankState();
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadSavedState());
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Loading & Error states per module
  const [onboardingLoading, setOnboardingLoading] = useState(false);
  const [onboardingStage, setOnboardingStage] = useState('');
  const [onboardingError, setOnboardingError] = useState<string | null>(null);

  const [discoveryLoading, setDiscoveryLoading] = useState(false);
  const [discoveryError, setDiscoveryError] = useState<string | null>(null);

  const [roadmapLoading, setRoadmapLoading] = useState(false);
  const [roadmapError, setRoadmapError] = useState<string | null>(null);

  const [skillGapLoading, setSkillGapLoading] = useState(false);
  const [skillGapError, setSkillGapError] = useState<string | null>(null);

  const [projectsLoading, setProjectsLoading] = useState(false);
  const [projectsError, setProjectsError] = useState<string | null>(null);

  const [nextStepLoading, setNextStepLoading] = useState(false);
  const [nextStepError, setNextStepError] = useState<string | null>(null);

  const [mentorLoading, setMentorLoading] = useState(false);
  const [mentorError, setMentorError] = useState<string | null>(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  // Computed roadmap metrics
  const { completedTasksCount, totalTasksCount, roadmapPercentage, completedTaskTitles, incompleteTaskTitles } =
    useMemo(() => {
      const milestones = state.roadmap?.milestones ?? [];
      let completed = 0;
      let total = 0;
      const doneTitles: string[] = [];
      const todoTitles: string[] = [];

      for (const ms of milestones) {
        for (const t of ms.tasks) {
          total += 1;
          if (t.completed) {
            completed += 1;
            doneTitles.push(t.title);
          } else {
            todoTitles.push(t.title);
          }
        }
      }

      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
      return {
        completedTasksCount: completed,
        totalTasksCount: total,
        roadmapPercentage: pct,
        completedTaskTitles: doneTitles,
        incompleteTaskTitles: todoTitles,
      };
    }, [state.roadmap]);

  const formatError = (err: unknown, fallback: string) => {
    if (err instanceof AiServiceError) {
      if (err.status === 503) {
        return 'Gemini API key is not configured on the server yet. You can still use curated demo data or configure GEMINI_API_KEY in Settings > Secrets.';
      }
      return err.message;
    }
    return err instanceof Error ? err.message : fallback;
  };

  // Launch Rahul Demo instantly
  const handleLaunchRahulDemo = () => {
    const demo = createRahulDemoState();
    setState(demo);
    setActiveTab('dashboard');
    setOnboardingError(null);
  };

  // Fallback sample workspace if AI unavailable during onboarding
  const handleOnboardingSampleFallback = (profile: StudentProfile) => {
    const demo = createRahulDemoState();
    setState({
      ...demo,
      profile: {
        ...profile,
        onboarded: true,
        careerGoal: profile.notSureYet ? 'AI Engineer' : profile.careerGoal,
      },
    });
    setActiveTab(profile.notSureYet ? 'discover' : 'dashboard');
    setOnboardingError(null);
  };

  // Full AI-powered Onboarding completion
  const handleCompleteOnboarding = async (profile: StudentProfile) => {
    setOnboardingLoading(true);
    setOnboardingError(null);

    try {
      const targetGoal = profile.notSureYet ? 'AI Engineer' : profile.careerGoal;
      setOnboardingStage('Generating your personalised career roadmap & skill diagnostics...');

      const updatedAssessment: CareerAssessment = {
        ...state.assessment,
        favouriteSubjects: profile.subjects.join(', ') || 'Core stream subjects',
        hobbies: profile.interests.join(', ') || 'Problem solving',
      };

      const [roadmapRes, skillGapRes, projectsRes, discoveryRes] = await Promise.all([
        fetchCareerRoadmap(profile, targetGoal),
        fetchSkillGapAnalysis(profile, targetGoal),
        fetchProjectIdeas(profile, targetGoal, []),
        profile.notSureYet
          ? fetchCareerDiscovery(profile, updatedAssessment)
          : Promise.resolve(null),
      ]);

      setOnboardingStage('Computing your Next Best Step action plan...');
      const allTodo = roadmapRes.milestones.flatMap((m) => m.tasks.map((t) => t.title));
      const nextStepRes = await fetchNextBestStep({
        profile: { ...profile, careerGoal: targetGoal },
        roadmapProgress: 0,
        completedTaskTitles: [],
        incompleteTaskTitles: allTodo,
        activeProjects: projectsRes.projects.map((p) => p.title),
        upcomingOpportunities: state.opportunities.map((o) => o.title),
      });

      setState((prev) => ({
        ...prev,
        profile,
        assessment: updatedAssessment,
        discoveryResult: discoveryRes ?? prev.discoveryResult,
        roadmap: roadmapRes,
        skillGap: skillGapRes,
        projects: projectsRes.projects,
        nextBestStep: nextStepRes,
        mentorHistory: [
          {
            id: `msg-${Date.now()}`,
            role: 'assistant',
            content: `Welcome to CareerPilot AI, ${profile.name}! I've set up your ${profile.yearOrGrade} workspace${
              profile.notSureYet
                ? ' and prepared 5 career recommendations for you to explore.'
                : ` with a personalised roadmap toward becoming a ${profile.careerGoal}.`
            } Your Next Best Step is ready on your dashboard.`,
            timestamp: new Date().toISOString(),
            suggestedActions: profile.notSureYet
              ? [{ label: 'Explore Career Matches', targetTab: 'discover' }]
              : [
                  { label: 'View My Roadmap', targetTab: 'roadmap' },
                  { label: 'Check Skill Gaps', targetTab: 'learn' },
                ],
          },
        ],
      }));

      setActiveTab(profile.notSureYet ? 'discover' : 'dashboard');
    } catch (err) {
      setOnboardingError(formatError(err, 'Could not connect to AI service during setup.'));
    } finally {
      setOnboardingLoading(false);
      setOnboardingStage('');
    }
  };

  // Switch career goal from Discovery or Mentor and regenerate roadmap + skill gaps + next step
  const handleSwitchCareerGoal = async (newGoal: string) => {
    const updatedProfile: StudentProfile = {
      ...state.profile,
      careerGoal: newGoal,
      notSureYet: false,
    };
    setState((prev) => ({ ...prev, profile: updatedProfile }));
    setRoadmapLoading(true);
    setRoadmapError(null);

    try {
      const [roadmapRes, skillGapRes, projectsRes] = await Promise.all([
        fetchCareerRoadmap(updatedProfile, newGoal),
        fetchSkillGapAnalysis(updatedProfile, newGoal),
        fetchProjectIdeas(updatedProfile, newGoal, []),
      ]);

      const allTodo = roadmapRes.milestones.flatMap((m) => m.tasks.map((t) => t.title));
      const nextStepRes = await fetchNextBestStep({
        profile: updatedProfile,
        roadmapProgress: 0,
        completedTaskTitles: [],
        incompleteTaskTitles: allTodo,
        activeProjects: projectsRes.projects.map((p) => p.title),
        upcomingOpportunities: state.opportunities.map((o) => o.title),
      });

      setState((prev) => ({
        ...prev,
        profile: updatedProfile,
        roadmap: roadmapRes,
        skillGap: skillGapRes,
        projects: projectsRes.projects,
        nextBestStep: nextStepRes,
      }));
      setActiveTab('roadmap');
    } catch (err) {
      setRoadmapError(
        formatError(err, 'Failed to regenerate AI roadmap for the selected career.')
      );
      setActiveTab('roadmap');
    } finally {
      setRoadmapLoading(false);
    }
  };

  // Module 1: Career Discovery
  const handleRunDiscovery = async (assessment: CareerAssessment) => {
    setDiscoveryLoading(true);
    setDiscoveryError(null);
    setState((prev) => ({ ...prev, assessment }));

    try {
      const res = await fetchCareerDiscovery(state.profile, assessment);
      setState((prev) => ({ ...prev, discoveryResult: res }));
    } catch (err) {
      setDiscoveryError(
        `${formatError(err, 'Failed to run career discovery.')} Showing sample analysis below if available.`
      );
      if (!state.discoveryResult) {
        setState((prev) => ({ ...prev, discoveryResult: RAHUL_DISCOVERY }));
      }
    } finally {
      setDiscoveryLoading(false);
    }
  };

  // Module 2: Roadmap task toggle + dynamic momentum update
  const handleToggleRoadmapTask = (milestoneId: string, taskId: string) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      let deltaHours = 0;
      let deltaTasks = 0;

      const updatedMilestones = prev.roadmap.milestones.map((ms) => {
        if (ms.id !== milestoneId) return ms;
        return {
          ...ms,
          tasks: ms.tasks.map((t) => {
            if (t.id !== taskId) return t;
            const nextCompleted = !t.completed;
            deltaHours = nextCompleted ? Math.min(t.estimatedHours, 3) : -Math.min(t.estimatedHours, 3);
            deltaTasks = nextCompleted ? 1 : -1;
            return { ...t, completed: nextCompleted };
          }),
        };
      });

      const updatedWeekly = prev.weeklyProgress.map((pt, idx) =>
        idx === prev.weeklyProgress.length - 1
          ? {
              ...pt,
              hours: Math.max(0, Number((pt.hours + deltaHours).toFixed(1))),
              tasksCompleted: Math.max(0, pt.tasksCompleted + deltaTasks),
            }
          : pt
      );

      return {
        ...prev,
        roadmap: { ...prev.roadmap, milestones: updatedMilestones },
        weeklyProgress: updatedWeekly,
      };
    });
  };

  const handleRegenerateRoadmap = async () => {
    setRoadmapLoading(true);
    setRoadmapError(null);
    try {
      const res = await fetchCareerRoadmap(state.profile, state.profile.careerGoal);
      setState((prev) => ({ ...prev, roadmap: res }));
    } catch (err) {
      setRoadmapError(formatError(err, 'Could not regenerate roadmap.'));
      if (!state.roadmap) {
        setState((prev) => ({ ...prev, roadmap: RAHUL_ROADMAP }));
      }
    } finally {
      setRoadmapLoading(false);
    }
  };

  // Module 3: Skill Gap Refresh
  const handleRefreshSkillGap = async () => {
    setSkillGapLoading(true);
    setSkillGapError(null);
    try {
      const res = await fetchSkillGapAnalysis(state.profile, state.profile.careerGoal);
      setState((prev) => ({ ...prev, skillGap: res }));
    } catch (err) {
      setSkillGapError(formatError(err, 'Could not refresh skill-gap analysis.'));
      if (!state.skillGap) {
        setState((prev) => ({ ...prev, skillGap: RAHUL_SKILL_GAP }));
      }
    } finally {
      setSkillGapLoading(false);
    }
  };

  const handleToggleResource = (resourceId: string) => {
    setState((prev) => {
      const exists = prev.completedResourceIds.includes(resourceId);
      return {
        ...prev,
        completedResourceIds: exists
          ? prev.completedResourceIds.filter((id) => id !== resourceId)
          : [...prev.completedResourceIds, resourceId],
      };
    });
  };

  // Module 4: Projects
  const handleToggleProjectMilestone = (projectId: string, milestoneId: string) => {
    setState((prev) => {
      const updated = prev.projects.map((proj) => {
        if (proj.id !== projectId) return proj;
        const milestones = proj.milestones.map((m) =>
          m.id === milestoneId ? { ...m, completed: !m.completed } : m
        );
        const done = milestones.filter((m) => m.completed).length;
        const status: 'Not Started' | 'In Progress' | 'Completed' =
          done === 0 ? 'Not Started' : done === milestones.length ? 'Completed' : 'In Progress';
        return { ...proj, milestones, status };
      });
      return { ...prev, projects: updated };
    });
  };

  const handleGenerateProjects = async () => {
    setProjectsLoading(true);
    setProjectsError(null);
    try {
      const res = await fetchProjectIdeas(
        state.profile,
        state.profile.careerGoal,
        completedTaskTitles
      );
      setState((prev) => ({ ...prev, projects: res.projects }));
    } catch (err) {
      setProjectsError(formatError(err, 'Could not generate project ideas.'));
      if (state.projects.length === 0) {
        setState((prev) => ({ ...prev, projects: RAHUL_PROJECTS }));
      }
    } finally {
      setProjectsLoading(false);
    }
  };

  // Opportunities bookmark
  const handleToggleSaveOpportunity = (id: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id ? { ...o, saved: !o.saved } : o
      ),
    }));
  };

  // Signature Feature: Recalculate Next Best Step
  const handleRefreshNextBestStep = async () => {
    setNextStepLoading(true);
    setNextStepError(null);
    try {
      const res = await fetchNextBestStep({
        profile: state.profile,
        roadmapProgress: roadmapPercentage,
        completedTaskTitles,
        incompleteTaskTitles,
        activeProjects: state.projects.map((p) => `${p.title} (${p.status})`),
        upcomingOpportunities: state.opportunities.map((o) => o.title),
      });
      setState((prev) => ({ ...prev, nextBestStep: res }));
    } catch (err) {
      setNextStepError(formatError(err, 'Could not recalculate Next Best Step.'));
      if (!state.nextBestStep) {
        setState((prev) => ({ ...prev, nextBestStep: RAHUL_NEXT_BEST_STEP }));
      }
    } finally {
      setNextStepLoading(false);
    }
  };

  // Module 5: AI Career Mentor
  const handleSendMentorMessage = async (message: string) => {
    const userMsg: MentorMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };

    const historyForApi = [...state.mentorHistory, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setState((prev) => ({
      ...prev,
      mentorHistory: [...prev.mentorHistory, userMsg],
    }));
    setMentorLoading(true);
    setMentorError(null);

    try {
      const res = await sendMentorMessage({
        message,
        history: historyForApi,
        studentContext: {
          name: state.profile.name,
          educationLevel: state.profile.educationLevel,
          stream: state.profile.stream,
          careerGoal: state.profile.careerGoal,
          interests: state.profile.interests,
          skills: state.profile.skills,
          roadmapPercentage,
          completedTasksCount,
          totalTasksCount,
          completedTaskTitles,
          nextBestStepHeadline: state.nextBestStep?.headline || '',
          projectTitles: state.projects.map((p) => `${p.title} (${p.status})`),
        },
      });

      const assistantMsg: MentorMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        timestamp: new Date().toISOString(),
        suggestedActions: res.suggestedActions,
        suggestedGoalChange: res.suggestedGoalChange,
      };

      setState((prev) => ({
        ...prev,
        mentorHistory: [...prev.mentorHistory, assistantMsg],
      }));
    } catch (err) {
      setMentorError(formatError(err, 'Mentor request failed.'));
    } finally {
      setMentorLoading(false);
    }
  };

  const handleSaveProfile = async (
    updated: StudentProfile,
    regenerateIfGoalChanged: boolean
  ) => {
    setState((prev) => ({ ...prev, profile: updated }));
    if (regenerateIfGoalChanged && updated.careerGoal) {
      await handleSwitchCareerGoal(updated.careerGoal);
    }
  };

  const handleResetOnboarding = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createBlankState());
    setActiveTab('dashboard');
  };

  if (!state.profile.onboarded) {
    return (
      <MotionConfig reducedMotion="user">
        <OnboardingFlow
          initialProfile={state.profile}
          onComplete={handleCompleteOnboarding}
          onLaunchRahulDemo={handleLaunchRahulDemo}
          isGenerating={onboardingLoading}
          generationStage={onboardingStage}
          errorMessage={onboardingError}
          onUseSampleFallback={handleOnboardingSampleFallback}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080C16] text-slate-100 flex">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          profile={state.profile}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onToggleMobile={() => setMobileMenuOpen((v) => !v)}
          roadmapPercentage={roadmapPercentage}
        />

        <div className="flex-1 flex flex-col min-w-0">
          {/* Workspace Top Bar */}
          <header className="sticky top-0 z-30 bg-[#080C16]/85 backdrop-blur-md border-b border-slate-800/80 px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <MobileHeaderButton onClick={() => setMobileMenuOpen(true)} />
              <div className="flex items-center gap-2 text-sm min-w-0">
                <span className="text-slate-400 hidden sm:inline">CareerPilot AI</span>
                <span className="text-slate-600 hidden sm:inline">/</span>
                <span className="font-medium text-white truncate">
                  {TAB_LABELS[activeTab]}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {state.profile.id !== 'student-rahul-demo' && (
                <button
                  type="button"
                  onClick={handleLaunchRahulDemo}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-slate-800 rounded-lg hover:bg-slate-800/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3 h-3 text-blue-400" />
                  <span>Load Rahul Demo</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveTab('mentor')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white brand-gradient-bg rounded-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Mentor</span>
              </button>
            </div>
          </header>

          {/* Main Content Viewport */}
          <main className="flex-1 px-5 sm:px-8 py-8 max-w-7xl w-full mx-auto">
            {activeTab === 'dashboard' && (
              <DashboardView
                state={state}
                roadmapPercentage={roadmapPercentage}
                completedTasksCount={completedTasksCount}
                totalTasksCount={totalTasksCount}
                onToggleRoadmapTask={handleToggleRoadmapTask}
                onNavigate={setActiveTab}
                onRefreshNextBestStep={handleRefreshNextBestStep}
                isRefreshingNextStep={nextStepLoading}
                nextStepError={nextStepError}
              />
            )}

            {activeTab === 'discover' && (
              <DiscoverCareersView
                profile={state.profile}
                assessment={state.assessment}
                discoveryResult={state.discoveryResult}
                onRunDiscovery={handleRunDiscovery}
                onSelectCareerGoal={handleSwitchCareerGoal}
                isLoading={discoveryLoading}
                error={discoveryError}
              />
            )}

            {activeTab === 'roadmap' && (
              <RoadmapView
                profile={state.profile}
                roadmap={state.roadmap}
                roadmapPercentage={roadmapPercentage}
                completedTasksCount={completedTasksCount}
                totalTasksCount={totalTasksCount}
                onToggleTask={handleToggleRoadmapTask}
                onRegenerateRoadmap={handleRegenerateRoadmap}
                isLoading={roadmapLoading}
                error={roadmapError}
              />
            )}

            {activeTab === 'learn' && (
              <LearnUpskillView
                profile={state.profile}
                skillGap={state.skillGap}
                completedResourceIds={state.completedResourceIds}
                onToggleResource={handleToggleResource}
                onRefreshSkillGap={handleRefreshSkillGap}
                isLoading={skillGapLoading}
                error={skillGapError}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsView
                profile={state.profile}
                projects={state.projects}
                onToggleProjectMilestone={handleToggleProjectMilestone}
                onGenerateProjects={handleGenerateProjects}
                isLoading={projectsLoading}
                error={projectsError}
              />
            )}

            {activeTab === 'opportunities' && (
              <OpportunitiesView
                profile={state.profile}
                opportunities={state.opportunities}
                onToggleSave={handleToggleSaveOpportunity}
              />
            )}

            {activeTab === 'mentor' && (
              <MentorView
                state={state}
                roadmapPercentage={roadmapPercentage}
                completedTasksCount={completedTasksCount}
                totalTasksCount={totalTasksCount}
                onSendMessage={handleSendMentorMessage}
                onNavigate={setActiveTab}
                onAcceptGoalChange={handleSwitchCareerGoal}
                isSending={mentorLoading}
                error={mentorError}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileView
                profile={state.profile}
                onSaveProfile={handleSaveProfile}
                onResetToOnboarding={handleResetOnboarding}
                onLoadRahulDemo={handleLaunchRahulDemo}
              />
            )}
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
