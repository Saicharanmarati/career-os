import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured in environment variables.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 600 * Math.pow(2, attempt)));
      }
    }
  }
  throw lastError;
}

function handleAiError(res: express.Response, err: unknown) {
  const message = err instanceof Error ? err.message : 'Unexpected AI service error';
  const status = message.includes('not configured') ? 503 : 500;
  console.error('[CareerPilot AI Error]:', message);
  res.status(status).json({
    error: message,
    aiAvailable: false,
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    const key = process.env.GEMINI_API_KEY;
    res.json({
      ok: true,
      aiConfigured: Boolean(key && key !== 'MY_GEMINI_API_KEY'),
    });
  });

  // MODULE 1: AI Career Discovery
  app.post('/api/ai/career-discovery', async (req, res) => {
    try {
      const { profile, assessment } = req.body;
      const ai = getAiClient();

      const prompt = `Analyze this student profile and career discovery assessment to recommend the top 5 most suitable career paths.

Student Profile:
- Name: ${profile?.name || 'Student'}
- Education Level: ${profile?.educationLevel || 'College'}
- Stream / Branch: ${profile?.stream || 'General'}
- Current Skills: ${(profile?.skills || []).map((s: { name: string; level: number }) => `${s.name} (${s.level}%)`).join(', ') || 'Beginner'}
- Interests: ${(profile?.interests || []).join(', ') || 'Not specified'}
- Initial Career Preference: ${profile?.careerGoal || 'Undecided'}

Assessment Responses:
- Interests & Hobbies: ${assessment?.hobbies || ''}
- Favourite Subjects: ${assessment?.favouriteSubjects || ''}
- Strengths: ${assessment?.strengths || ''}
- Areas to Improve / Weaknesses: ${assessment?.weaknesses || ''}
- Preferred Working Environment: ${assessment?.workEnvironment || ''}
- Technical vs Creative Balance: ${assessment?.technicalVsCreative || ''}
- Long-term Ambitions: ${assessment?.ambitions || ''}

Ensure the recommendations fit their education stage (${profile?.educationLevel}) and clearly explain why each career fits, required qualifications, expected skills, future opportunities, and alternative paths.`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
          config: {
            systemInstruction:
              'You are CareerPilot AI, an expert academic and career mentor for Class 10, Class 12/Intermediate, and College students. Be realistic, encouraging, specific, and structured. Rank the best-fitting career first.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                recommendations: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      matchPercentage: { type: Type.INTEGER },
                      whyItMatches: { type: Type.STRING },
                      requiredQualifications: { type: Type.ARRAY, items: { type: Type.STRING } },
                      expectedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                      futureOpportunities: { type: Type.STRING },
                      alternativeOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
                      typicalTimeline: { type: Type.STRING },
                    },
                    required: [
                      'id',
                      'title',
                      'matchPercentage',
                      'whyItMatches',
                      'requiredQualifications',
                      'expectedSkills',
                      'futureOpportunities',
                      'alternativeOptions',
                      'typicalTimeline',
                    ],
                  },
                },
              },
              required: ['summary', 'recommendations'],
            },
          },
        })
      );

      const data = JSON.parse((response.text ?? '{}').trim());
      res.json(data);
    } catch (err) {
      handleAiError(res, err);
    }
  });

  // MODULE 2: Personalised Career Roadmap
  app.post('/api/ai/roadmap', async (req, res) => {
    try {
      const { profile, careerGoal } = req.body;
      const ai = getAiClient();

      const prompt = `Generate a personalised 6-month step-by-step career roadmap for this student.

Student Profile:
- Name: ${profile?.name || 'Student'}
- Education Level: ${profile?.educationLevel || 'College'}
- Stream / Branch: ${profile?.stream || 'Computer Science'}
- Current Skills: ${(profile?.skills || []).map((s: { name: string; level: number }) => `${s.name} (${s.level}%)`).join(', ') || 'None yet'}
- Target Career Goal: ${careerGoal || profile?.careerGoal || 'AI Engineer'}

Create 6 sequential milestones distributed across Beginner (Months 1-2), Intermediate (Months 3-4), and Advanced (Months 5-6) levels. Each milestone must have 3-4 concrete, actionable tasks, a clear weekly learning target, and skills unlocked. Also include 2 realistic alternative pathways.`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
          config: {
            systemInstruction:
              'You are CareerPilot AI. Design practical, student-friendly career roadmaps tailored to their current education level and existing skills so they do not re-learn things they already know well, while strengthening fundamentals.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                careerGoal: { type: Type.STRING },
                overview: { type: Type.STRING },
                estimatedDuration: { type: Type.STRING },
                milestones: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      level: { type: Type.STRING },
                      timeframe: { type: Type.STRING },
                      weeklyTarget: { type: Type.STRING },
                      skillsUnlocked: { type: Type.ARRAY, items: { type: Type.STRING } },
                      tasks: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            id: { type: Type.STRING },
                            title: { type: Type.STRING },
                            estimatedHours: { type: Type.INTEGER },
                          },
                          required: ['id', 'title', 'estimatedHours'],
                        },
                      },
                    },
                    required: [
                      'id',
                      'title',
                      'description',
                      'level',
                      'timeframe',
                      'weeklyTarget',
                      'skillsUnlocked',
                      'tasks',
                    ],
                  },
                },
                alternativePathways: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      whenToChoose: { type: Type.STRING },
                    },
                    required: ['title', 'description', 'whenToChoose'],
                  },
                },
              },
              required: ['careerGoal', 'overview', 'estimatedDuration', 'milestones', 'alternativePathways'],
            },
          },
        })
      );

      const raw = JSON.parse((response.text ?? '{}').trim());
      // Ensure tasks have completed: false
      if (Array.isArray(raw.milestones)) {
        raw.milestones = raw.milestones.map((m: Record<string, unknown>) => ({
          ...m,
          tasks: Array.isArray(m.tasks)
            ? m.tasks.map((t: Record<string, unknown>) => ({ ...t, completed: false }))
            : [],
        }));
      }
      res.json(raw);
    } catch (err) {
      handleAiError(res, err);
    }
  });

  // MODULE 3: Skill-Gap Analysis & Learning Resources
  app.post('/api/ai/skill-gap', async (req, res) => {
    try {
      const { profile, careerGoal } = req.body;
      const ai = getAiClient();

      const prompt = `Perform a skill-gap analysis and recommend free, high-quality learning resources for this student.

Student Profile:
- Education Level: ${profile?.educationLevel}
- Stream: ${profile?.stream}
- Current Skills: ${(profile?.skills || []).map((s: { name: string; level: number }) => `${s.name}: ${s.level}%`).join(', ')}
- Target Career Goal: ${careerGoal || profile?.careerGoal}

Return:
1. 6 key skills required for the target career, comparing their current proficiency (0-100) vs target proficiency (0-100), priority ('High' | 'Medium' | 'Low'), and specific next action.
2. 6 curated learning resources spanning Free Courses, YouTube Tutorials, Documentation, Practice Platforms, Coding Challenges, and Certifications. Only use real, canonical, well-known domain URLs (like https://docs.python.org/3/tutorial/, https://www.kaggle.com/learn, https://www.freecodecamp.org/, https://roadmap.sh/, https://leetcode.com/, https://pytorch.org/tutorials/, https://react.dev/learn, https://cs50.harvard.edu/python/). Never invent obscure or fake URLs.`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
          config: {
            systemInstruction:
              'You are CareerPilot AI Learning Assistant. Provide honest, structured skill-gap analysis and verified canonical learning platforms.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                nextSkillFocus: { type: Type.STRING },
                skillGaps: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      skill: { type: Type.STRING },
                      currentLevel: { type: Type.INTEGER },
                      targetLevel: { type: Type.INTEGER },
                      priority: { type: Type.STRING },
                      recommendation: { type: Type.STRING },
                    },
                    required: ['skill', 'currentLevel', 'targetLevel', 'priority', 'recommendation'],
                  },
                },
                resources: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      provider: { type: Type.STRING },
                      category: { type: Type.STRING },
                      skillCovered: { type: Type.STRING },
                      difficulty: { type: Type.STRING },
                      duration: { type: Type.STRING },
                      url: { type: Type.STRING },
                      whyRecommended: { type: Type.STRING },
                    },
                    required: [
                      'id',
                      'title',
                      'provider',
                      'category',
                      'skillCovered',
                      'difficulty',
                      'duration',
                      'url',
                      'whyRecommended',
                    ],
                  },
                },
              },
              required: ['summary', 'nextSkillFocus', 'skillGaps', 'resources'],
            },
          },
        })
      );

      const data = JSON.parse((response.text ?? '{}').trim());
      res.json(data);
    } catch (err) {
      handleAiError(res, err);
    }
  });

  // MODULE 4: Practical Project Ideas Generator
  app.post('/api/ai/projects', async (req, res) => {
    try {
      const { profile, careerGoal, completedMilestones } = req.body;
      const ai = getAiClient();

      const prompt = `Recommend 3 practical, portfolio-worthy projects for this student.

Student Profile:
- Education Level: ${profile?.educationLevel}
- Stream: ${profile?.stream}
- Current Skills: ${(profile?.skills || []).map((s: { name: string; level: number }) => `${s.name} (${s.level}%)`).join(', ')}
- Target Career Goal: ${careerGoal || profile?.careerGoal}
- Completed Milestones: ${(completedMilestones || []).join(', ') || 'Starting out'}

Provide 1 Beginner bridge project, 1 Intermediate portfolio project, and 1 Capstone/Hackathon-ready project. Include concrete implementation milestones for each.`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
          config: {
            systemInstruction:
              'You are CareerPilot AI Project Architect. Recommend realistic, impressive student projects with clear build milestones.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                projects: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      difficulty: { type: Type.STRING },
                      technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
                      skillsGained: { type: Type.ARRAY, items: { type: Type.STRING } },
                      estimatedWeeks: { type: Type.INTEGER },
                      milestones: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            id: { type: Type.STRING },
                            title: { type: Type.STRING },
                          },
                          required: ['id', 'title'],
                        },
                      },
                    },
                    required: [
                      'id',
                      'title',
                      'description',
                      'difficulty',
                      'technologies',
                      'skillsGained',
                      'estimatedWeeks',
                      'milestones',
                    ],
                  },
                },
              },
              required: ['projects'],
            },
          },
        })
      );

      const raw = JSON.parse((response.text ?? '{}').trim());
      if (Array.isArray(raw.projects)) {
        raw.projects = raw.projects.map((p: Record<string, unknown>) => ({
          ...p,
          status: 'Not Started',
          milestones: Array.isArray(p.milestones)
            ? p.milestones.map((m: Record<string, unknown>) => ({ ...m, completed: false }))
            : [],
        }));
      }
      res.json(raw);
    } catch (err) {
      handleAiError(res, err);
    }
  });

  // SIGNATURE FEATURE: Next Best Step + Weekly Action Plan
  app.post('/api/ai/next-best-step', async (req, res) => {
    try {
      const { profile, roadmapProgress, completedTaskTitles, incompleteTaskTitles, activeProjects, upcomingOpportunities } =
        req.body;
      const ai = getAiClient();

      const prompt = `Determine the single most impactful "Next Best Step" and a concrete 5-day Weekly Action Plan for this student.

Student:
- Name: ${profile?.name}
- Education: ${profile?.educationLevel} (${profile?.stream})
- Career Goal: ${profile?.careerGoal}
- Current Skills: ${(profile?.skills || []).map((s: { name: string; level: number }) => `${s.name}: ${s.level}%`).join(', ')}
- Roadmap Completion: ${roadmapProgress ?? 0}%
- Recently Completed Tasks: ${(completedTaskTitles || []).slice(-5).join(', ') || 'None yet'}
- Next Upcoming Roadmap Tasks: ${(incompleteTaskTitles || []).slice(0, 5).join(', ') || 'Start foundation'}
- Projects in Progress: ${(activeProjects || []).join(', ') || 'None started'}
- Available Opportunities: ${(upcomingOpportunities || []).slice(0, 3).join(', ') || 'General hackathons'}

Give ONE crystal-clear, specific Next Best Step (for example: "You have completed Python basics. Your next best step is to build a Student Marks Analysis project using NumPy and Pandas before starting machine learning.") plus a 5-step weekly action plan.`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: prompt,
          config: {
            systemInstruction:
              'You are CareerPilot AI Career Navigator. Be decisive, concise, and deeply personalized to the student current state.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                headline: { type: Type.STRING },
                rationale: { type: Type.STRING },
                actionLabel: { type: Type.STRING },
                targetTab: { type: Type.STRING },
                estimatedTime: { type: Type.STRING },
                prioritySkill: { type: Type.STRING },
                weeklyPlan: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      day: { type: Type.STRING },
                      task: { type: Type.STRING },
                      duration: { type: Type.STRING },
                      outcome: { type: Type.STRING },
                    },
                    required: ['day', 'task', 'duration', 'outcome'],
                  },
                },
              },
              required: [
                'headline',
                'rationale',
                'actionLabel',
                'targetTab',
                'estimatedTime',
                'prioritySkill',
                'weeklyPlan',
              ],
            },
          },
        })
      );

      const data = JSON.parse((response.text ?? '{}').trim());
      res.json(data);
    } catch (err) {
      handleAiError(res, err);
    }
  });

  // MODULE 5: Personal AI Career Agent (Mentor)
  app.post('/api/ai/mentor', async (req, res) => {
    try {
      const { message, history, studentContext } = req.body;
      const ai = getAiClient();

      const systemInstruction = `You are CareerPilot AI Mentor — a warm, insightful, deeply practical personal career mentor for students (Class 10, Class 12/Intermediate, and College). You are NOT a generic chatbot; you know this student's exact profile and progress:

STUDENT CONTEXT:
- Name: ${studentContext?.name}
- Education: ${studentContext?.educationLevel} (${studentContext?.stream})
- Career Goal: ${studentContext?.careerGoal}
- Interests: ${(studentContext?.interests || []).join(', ')}
- Skills: ${(studentContext?.skills || []).map((s: { name: string; level: number }) => `${s.name} (${s.level}%)`).join(', ')}
- Roadmap Progress: ${studentContext?.roadmapPercentage ?? 0}% completed (${studentContext?.completedTasksCount ?? 0}/${studentContext?.totalTasksCount ?? 0} tasks)
- Completed Milestones/Tasks: ${(studentContext?.completedTaskTitles || []).slice(-6).join('; ') || 'Just getting started'}
- Current Next Best Step: ${studentContext?.nextBestStepHeadline || 'Establish core foundations'}
- Active Projects: ${(studentContext?.projectTitles || []).join(', ') || 'None yet'}

INSTRUCTIONS:
1. Reference the student's actual profile, skills, and progress naturally in your guidance.
2. Give concrete, structured, actionable next steps (weekly targets, project ideas, skill-gap advice, or opportunity prep).
3. If the student expresses interest in switching to a different career goal, include suggestedGoalChange with the new goal name so they can update their roadmap in one click.
4. Suggest 2-3 helpful navigation actions from: 'dashboard', 'discover', 'roadmap', 'learn', 'projects', 'opportunities'.`;

      const conversationHistory = Array.isArray(history)
        ? history
            .slice(-8)
            .map((h: { role: string; content: string }) => `${h.role === 'user' ? 'Student' : 'Mentor'}: ${h.content}`)
            .join('\n')
        : '';

      const fullPrompt = conversationHistory
        ? `Previous conversation:\n${conversationHistory}\n\nStudent's new message: ${message}`
        : `Student's message: ${message}`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents: fullPrompt,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                reply: { type: Type.STRING },
                suggestedActions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      label: { type: Type.STRING },
                      targetTab: { type: Type.STRING },
                    },
                    required: ['label', 'targetTab'],
                  },
                },
                suggestedGoalChange: {
                  type: Type.OBJECT,
                  properties: {
                    hasChange: { type: Type.BOOLEAN },
                    newGoal: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                  required: ['hasChange', 'newGoal', 'reason'],
                },
              },
              required: ['reply', 'suggestedActions', 'suggestedGoalChange'],
            },
          },
        })
      );

      const data = JSON.parse((response.text ?? '{}').trim());
      res.json(data);
    } catch (err) {
      handleAiError(res, err);
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CareerPilot AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
