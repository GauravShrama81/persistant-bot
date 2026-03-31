# KAI - Kadal AI Assistant PRD

## Overview
KAI (Kadal AI) is a next-generation AI assistant embedded within a Learning Management System (LMS) for teachers and students in Higher Education and K-12. It is a persistent, context-aware AI co-pilot that lives as an expandable right-panel sidepanel within the LMS.

## Tech Stack
- Frontend: React.js, Tailwind CSS, Shadcn/UI
- Backend: FastAPI (mock, not used in prototype)
- Design System: Custom HSL tokens, Space Grotesk + Figtree fonts

## Design System
- Primary: Teal (HSL 185 62% 32%) - KAI brand color
- Secondary: Ocean Blue (HSL 215 38% 35%)
- Accent: Seafoam Green (HSL 165 48% 42%)
- Background: Light cool gray (HSL 210 30% 97%)
- Gradients: Teal-to-blue (var(--gradient-kai))

## Features Implemented

### KAI Panel (Persistent Right Panel)
- Expandable/collapsible sidepanel (380px expanded, 48px collapsed)
- KAI header with role badge, minimize, close, new-conversation controls
- Context bar showing current LMS breadcrumb, progress, and alerts
- Chat/Skills tab switcher
- Persistent conversation memory per role

### 4 User Roles
1. **Higher Ed Student** (Alex Chen) - CS 401, Module 3: Bias in ML
2. **Higher Ed Instructor** (Dr. Sarah Miller) - CS 401 Gradebook
3. **K12 Teacher** (Ms. Jennifer Park) - Grade 7 Science Class
4. **K12 Student** (Jordan Rivera) - Chapter 4 Climate & Weather

### Skill Clusters
- Higher Ed Student: Study & Comprehension, Create & Generate, Assignment Support, Progress & Path
- Higher Ed Instructor: Class Awareness, Content Generation
- K12 Teacher: Intervention & Attention, Lesson Personalization, Content & Assessment
- K12 Student: Understand & Learn, Assignment Help

### AI Artifacts
- Flashcard Forge (interactive flip cards with Got it/Still learning tracking)
- Quiz Me (multi-question quiz with feedback and scoring)
- At-Risk Table (student risk analysis with severity levels)
- Attention Groups (K12 student groupings with action recommendations)
- Nudge Draft (editable message draft with send functionality)
- Simple Explain (K12 age-appropriate explanations with analogies)
- Rubric Builder (multi-criteria scoring rubric table)
- Lesson Variants (differentiated instruction with teacher approval flow)

### Design Principles Implemented
1. Intent First, Interface Second - Suggestion strip shows contextual actions
2. Conversations Produce Structured Outcomes - Rich artifact cards
3. Progressive Structuring - Vague inputs get structured responses
4. Show System Thinking - "Show KAI's thinking" toggle
5. AI Acts, Not Just Responds - Action buttons on responses
6. Make AI Collaboration Visible - Source citations on responses
7. Clear Control - New conversation button, role switcher
8. Multiple Expertise Levels - Different complexity per role
9. Conversation Triggers Workflows - Skills panel with multi-step flows
10. Design for Attention - Concise responses with visual artifacts

### LMS Mock Content
- Higher Ed Student: Module item list, reading materials, progress stats
- Higher Ed Instructor: Gradebook with color-coded risk indicators
- K12 Teacher: Student roster with completion bars and status badges
- K12 Student: Lesson progression with quiz alerts

## File Structure
```
/app/frontend/src/
├── App.js
├── App.css
├── index.css (design tokens)
├── components/
│   ├── KAIPanel/
│   │   ├── KAIPanel.jsx (main panel)
│   │   ├── KAIContextBar.jsx
│   │   ├── KAISkillRail.jsx
│   │   ├── KAISuggestionStrip.jsx
│   │   ├── KAIChatSurface.jsx
│   │   └── KAIArtifactCard.jsx
│   └── LMS/
│       ├── LMSLayout.jsx
│       ├── LMSSidebar.jsx
│       └── LMSContent.jsx
├── data/
│   └── kaiData.js (all mock data)
└── hooks/
    └── useKAI.js (state management)
```

## Mock Data Notes
- All AI responses are MOCKED (no backend LLM calls)
- Conversation history is pre-seeded with realistic demo conversations
- Student/instructor data is fictional
- Role switching updates LMS content, user info, and KAI context dynamically
