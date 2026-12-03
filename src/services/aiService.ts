import {
  CareerAssessment,
  CareerDiscoveryResult,
  CareerProject,
  CareerRoadmap,
  MentorMessage,
  NextBestStep,
  SkillGapResult,
  StudentProfile,
} from '../types';

export class AiServiceError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'AiServiceError';
    this.status = status;
  }
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new AiServiceError(data?.error || `Request failed (${res.status})`, res.status);
  }
  return data as T;
}

export async function checkAiHealth(): Promise<{ ok: boolean; aiConfigured: boolean }> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return { ok: false, aiConfigured: false };
    return await res.json();
  } catch {
    return { ok: false, aiConfigured: false };
  }
}

export async function fetchCareerDiscovery(
  profile: StudentProfile,
  assessment: CareerAssessment
): Promise<CareerDiscoveryResult> {
  return postJson<CareerDiscoveryResult>('/api/ai/career-discovery', { profile, assessment });
}

export async function fetchCareerRoadmap(
  profile: StudentProfile,
  careerGoal: string
): Promise<CareerRoadmap> {
  return postJson<CareerRoadmap>('/api/ai/roadmap', { profile, careerGoal });
}

export async function fetchSkillGapAnalysis(
  profile: StudentProfile,
  careerGoal: string
): Promise<SkillGapResult> {
  return postJson<SkillGapResult>('/api/ai/skill-gap', { profile, careerGoal });
}

export async function fetchProjectIdeas(
  profile: StudentProfile,
  careerGoal: string,
  completedMilestones: string[]
): Promise<{ projects: CareerProject[] }> {
  return postJson<{ projects: CareerProject[] }>('/api/ai/projects', {
    profile,
    careerGoal,
    completedMilestones,
  });
}

export async function fetchNextBestStep(payload: {
  profile: StudentProfile;
  roadmapProgress: number;
  completedTaskTitles: string[];
  incompleteTaskTitles: string[];
  activeProjects: string[];
  upcomingOpportunities: string[];
}): Promise<NextBestStep> {
  return postJson<NextBestStep>('/api/ai/next-best-step', payload);
}

export async function sendMentorMessage(payload: {
  message: string;
  history: Array<{ role: string; content: string }>;
  studentContext: {
    name: string;
    educationLevel: string;
    stream: string;
    careerGoal: string;
    interests: string[];
    skills: Array<{ name: string; level: number }>;
    roadmapPercentage: number;
    completedTasksCount: number;
    totalTasksCount: number;
    completedTaskTitles: string[];
    nextBestStepHeadline: string;
    projectTitles: string[];
  };
}): Promise<{
  reply: string;
  suggestedActions?: MentorMessage['suggestedActions'];
  suggestedGoalChange?: MentorMessage['suggestedGoalChange'];
}> {
  return postJson('/api/ai/mentor', payload);
}
