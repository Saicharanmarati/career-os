export type EducationCategory = 'Class 10' | 'Intermediate (Class 12)' | 'College';

export type NavTab =
  | 'dashboard'
  | 'discover'
  | 'roadmap'
  | 'learn'
  | 'projects'
  | 'opportunities'
  | 'mentor'
  | 'profile';

export interface SkillProficiency {
  name: string;
  level: number; // 0 to 100
}

export interface StudentProfile {
  id: string;
  name: string;
  educationLevel: EducationCategory;
  yearOrGrade: string;
  stream: string;
  subjects: string[];
  interests: string[];
  skills: SkillProficiency[];
  careerGoal: string;
  notSureYet: boolean;
  onboarded: boolean;
  weeklyHoursTarget: number;
  createdAt: string;
}

export interface CareerAssessment {
  hobbies: string;
  favouriteSubjects: string;
  strengths: string;
  weaknesses: string;
  workEnvironment: string;
  technicalVsCreative: string;
  ambitions: string;
}

export interface CareerRecommendation {
  id: string;
  title: string;
  matchPercentage: number;
  whyItMatches: string;
  requiredQualifications: string[];
  expectedSkills: string[];
  futureOpportunities: string;
  alternativeOptions: string[];
  typicalTimeline: string;
}

export interface CareerDiscoveryResult {
  summary: string;
  recommendations: CareerRecommendation[];
  generatedAt?: string;
  isSampleData?: boolean;
}

export interface RoadmapTask {
  id: string;
  title: string;
  estimatedHours: number;
  completed: boolean;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | string;
  timeframe: string;
  weeklyTarget: string;
  skillsUnlocked: string[];
  tasks: RoadmapTask[];
}

export interface AlternativePathway {
  title: string;
  description: string;
  whenToChoose: string;
}

export interface CareerRoadmap {
  careerGoal: string;
  overview: string;
  estimatedDuration: string;
  milestones: RoadmapMilestone[];
  alternativePathways: AlternativePathway[];
  isSampleData?: boolean;
}

export interface SkillGapItem {
  skill: string;
  currentLevel: number;
  targetLevel: number;
  priority: 'High' | 'Medium' | 'Low' | string;
  recommendation: string;
}

export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  category:
    | 'Free Course'
    | 'YouTube'
    | 'Documentation'
    | 'Practice Platform'
    | 'Coding Challenge'
    | 'Certification'
    | string;
  skillCovered: string;
  difficulty: string;
  duration: string;
  url: string;
  whyRecommended: string;
  completed?: boolean;
}

export interface SkillGapResult {
  summary: string;
  nextSkillFocus: string;
  skillGaps: SkillGapItem[];
  resources: LearningResource[];
  isSampleData?: boolean;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface CareerProject {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | string;
  technologies: string[];
  skillsGained: string[];
  estimatedWeeks: number;
  status: 'Not Started' | 'In Progress' | 'Completed';
  milestones: ProjectMilestone[];
}

export type OpportunityCategory =
  | 'Hackathon'
  | 'Coding Competition'
  | 'Internship'
  | 'Scholarship'
  | 'Workshop'
  | 'Buildathon';

export interface OpportunityItem {
  id: string;
  title: string;
  organizer: string;
  category: OpportunityCategory;
  eligibility: string;
  deadline: string;
  mode: 'Online' | 'Hybrid' | 'In-Person';
  description: string;
  skillsMatched: string[];
  targetEducation: EducationCategory[];
  url: string;
  isSampleListing: boolean;
  saved?: boolean;
}

export interface WeeklyPlanStep {
  day: string;
  task: string;
  duration: string;
  outcome: string;
}

export interface NextBestStep {
  headline: string;
  rationale: string;
  actionLabel: string;
  targetTab: NavTab;
  estimatedTime: string;
  prioritySkill: string;
  weeklyPlan: WeeklyPlanStep[];
  isSampleData?: boolean;
}

export interface MentorMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedActions?: Array<{ label: string; targetTab: NavTab }>;
  suggestedGoalChange?: {
    hasChange: boolean;
    newGoal: string;
    reason: string;
  };
}

export interface WeeklyProgressPoint {
  week: string;
  hours: number;
  tasksCompleted: number;
}

export interface AppState {
  profile: StudentProfile;
  assessment: CareerAssessment;
  discoveryResult: CareerDiscoveryResult | null;
  roadmap: CareerRoadmap | null;
  skillGap: SkillGapResult | null;
  projects: CareerProject[];
  opportunities: OpportunityItem[];
  nextBestStep: NextBestStep | null;
  mentorHistory: MentorMessage[];
  weeklyProgress: WeeklyProgressPoint[];
  completedResourceIds: string[];
}
