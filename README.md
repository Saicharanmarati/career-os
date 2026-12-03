# CareerPilot AI

**Your Personal AI Career Companion**  
*Discover your potential. Build your skills. Shape your future.*

CareerPilot AI is a full-stack AI Career OS designed for **Class 10**, **Intermediate (Class 12)**, and **College** students. It replaces career confusion with a personalised, interactive journey across career discovery, step-by-step roadmaps, skill-gap diagnostics, practical projects, opportunities, and a context-aware AI Career Mentor.

## Core Modules

1. **Next Best Step — AI Career Navigator**: Computes the single highest-impact action and a 5-day weekly plan based on the student's career goal, skill proficiencies, roadmap progress, and active projects.
2. **AI Career Discovery**: Interactive career assessment recommending the top 5 best-fitting career paths with qualifications, skills, future opportunities, and alternative options.
3. **Personalised Career Roadmap**: 6-month beginner/intermediate/advanced milestone plan with weekly targets, interactive task completion, and alternative pathways.
4. **AI Learning Assistant & Skill-Gap Analysis**: Visualizes current vs. target skill proficiency (Recharts) and curates free courses, YouTube series, documentation, challenges, and certifications.
5. **Project & Opportunity Finder**: Recommends portfolio-worthy projects with build milestones, plus hackathons, buildathons, internships, coding competitions, workshops, and scholarships (with sample listings clearly labeled).
6. **Personal AI Career Mentor**: Context-aware AI career agent connected to the student's saved profile and live roadmap progress, capable of adapting goals and regenerating roadmaps.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts, Motion
- **Backend**: Express (`server.ts`) + `@google/genai` SDK (`gemini-4-hydrogen`) with structured JSON schemas
- **Persistence**: Local browser persistence (`localStorage`) + curated offline/demo fallback mode (Rahul — B.Tech 2nd Year CSE → AI Engineer)

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` and set your Gemini API key:
   ```env
   GEMINI_API_KEY="your_gemini_api_key"
   ```

3. **Run in development**:
   ```bash
   npm run dev
   ```
   The app and API server run together on `http://localhost:3000`.

4. **Build for production**:
   ```bash
   npm run build
   npm start
   ```

## Demo Walkthrough (Rahul — B.Tech 2nd Year CSE)

1. On the onboarding screen, click **Prefill Rahul Demo** (to step through onboarding) or **Launch Instant Demo**.
2. Explore the **Next Best Step** navigator on the Dashboard (`Build Student Marks Analysis project before Machine Learning`).
3. Toggle a task in **Today's Learning Tasks** or **My Roadmap** and watch progress and the momentum chart update live.
4. Inspect **Learn & Upskill** for skill-gap charts, **Projects** for build milestones, **Opportunities** for hackathons/internships, and **AI Career Mentor** for personalized advice.
