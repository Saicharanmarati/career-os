import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Loader2,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
import { AppState, NavTab } from '../types';

interface MentorViewProps {
  state: AppState;
  roadmapPercentage: number;
  completedTasksCount: number;
  totalTasksCount: number;
  onSendMessage: (message: string) => Promise<void>;
  onNavigate: (tab: NavTab) => void;
  onAcceptGoalChange: (newGoal: string) => Promise<void>;
  isSending: boolean;
  error: string | null;
}

const STARTER_PROMPTS = [
  'What should I focus on this week based on my current roadmap?',
  "I want to become an AI engineer, but I don't know advanced math yet. Where do I start?",
  'Identify my biggest skill gap right now and suggest a mini-project.',
  'How can I prepare for my first summer internship as a 2nd-year student?',
];

export const MentorView: React.FC<MentorViewProps> = ({
  state,
  roadmapPercentage,
  completedTasksCount,
  totalTasksCount,
  onSendMessage,
  onNavigate,
  onAcceptGoalChange,
  isSending,
  error,
}) => {
  const [input, setInput] = useState('');
  const [switchingGoal, setSwitchingGoal] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;
    setInput('');
    await onSendMessage(trimmed);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  const handleQuickPrompt = async (prompt: string) => {
    if (isSending) return;
    await onSendMessage(prompt);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-blue-400 mb-1">
          Module 5 · Personal AI Career Agent
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-white">
          AI Career Mentor
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Context-aware guidance connected directly to your profile, skills, roadmap progress, and career goals.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Active Student Memory Context */}
        <aside className="lg:col-span-4 glass-surface rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Mentor Context Active</span>
          </div>

          <div className="space-y-3 text-xs border-t border-slate-800/80 pt-3">
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Student</span>
              <span className="text-white font-medium">{state.profile.name}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Education</span>
              <span className="text-slate-200">{state.profile.yearOrGrade}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Career Goal</span>
              <span className="text-blue-400 font-medium">{state.profile.careerGoal}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Roadmap Progress</span>
              <span className="font-mono tabular-nums text-white">
                {roadmapPercentage}% ({completedTasksCount}/{totalTasksCount})
              </span>
            </div>
            <div>
              <span className="text-slate-400 block mb-1">Known Skills</span>
              <span className="text-slate-200 font-mono leading-relaxed">
                {state.profile.skills.map((s) => `${s.name} ${s.level}%`).join(' · ') || 'None'}
              </span>
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-3 space-y-2">
            <div className="text-xs font-medium text-slate-400">Ask Your Mentor</div>
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isSending}
                onClick={() => handleQuickPrompt(prompt)}
                className="w-full text-left p-2.5 rounded-lg bg-[#0B1120]/80 hover:bg-slate-800/80 border border-slate-800 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </aside>

        {/* Right: Conversation Area */}
        <div className="lg:col-span-8 glass-surface rounded-2xl flex flex-col h-[620px]">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {state.mentorHistory.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3 px-4">
                <Bot className="w-9 h-9 text-blue-400" />
                <h2 className="text-base font-semibold text-white">
                  Start a conversation with CareerPilot Mentor
                </h2>
                <p className="text-sm text-slate-400 max-w-md">
                  Ask about skills, weekly targets, project ideas, hackathons, or even switching career directions.
                </p>
              </div>
            ) : (
              state.mentorHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-3 ${
                      msg.role === 'user'
                        ? 'brand-gradient-bg text-white'
                        : 'bg-[#0B1120]/90 border border-slate-800 text-slate-100'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.content}</div>

                    {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {msg.suggestedActions.map((act) => (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => onNavigate(act.targetTab)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800/90 hover:bg-slate-700 text-blue-300 rounded-lg border border-slate-700 transition-colors cursor-pointer"
                          >
                            <span>{act.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    )}

                    {msg.suggestedGoalChange?.hasChange && msg.suggestedGoalChange.newGoal && (
                      <div className="p-3 rounded-xl bg-violet-600/15 border border-violet-500/40 space-y-2">
                        <div className="text-xs font-medium text-violet-200">
                          Adapt Career Goal to {msg.suggestedGoalChange.newGoal}?
                        </div>
                        <p className="text-xs text-slate-300">
                          {msg.suggestedGoalChange.reason}
                        </p>
                        <button
                          type="button"
                          disabled={switchingGoal === msg.suggestedGoalChange.newGoal}
                          onClick={async () => {
                            const goal = msg.suggestedGoalChange!.newGoal;
                            setSwitchingGoal(goal);
                            await onAcceptGoalChange(goal);
                            setSwitchingGoal(null);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>
                            {switchingGoal === msg.suggestedGoalChange.newGoal
                              ? 'Adapting Roadmap...'
                              : `Switch Goal & Update Roadmap`}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {isSending && (
              <div className="flex justify-start">
                <div className="rounded-2xl px-4 py-3 bg-[#0B1120]/90 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                  <span>Thinking with your profile & roadmap context...</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {error && (
            <div className="mx-5 mb-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/40 text-xs text-amber-200">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="p-4 border-t border-slate-800/80 flex items-center gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your AI mentor about skills, projects, roadmaps, or career shifts..."
              className="flex-1 px-4 py-2.5 text-sm rounded-xl bg-[#0B1120] border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white brand-gradient-bg rounded-xl hover:opacity-95 disabled:opacity-50 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
