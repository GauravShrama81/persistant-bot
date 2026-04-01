// ============================================================
// KAI - Kadal AI Assistant: Mock Data & Use Cases
// ============================================================

export const ROLES = {
  HIGHER_ED_STUDENT: 'higher_ed_student',
  HIGHER_ED_INSTRUCTOR: 'higher_ed_instructor',
  K12_TEACHER: 'k12_teacher',
  K12_STUDENT: 'k12_student',
};

export const ROLE_CONFIG = {
  [ROLES.HIGHER_ED_STUDENT]: {
    label: 'Higher Ed Student',
    shortLabel: 'Student',
    icon: 'GraduationCap',
    color: 'hsl(220 70% 50%)',
    colorClass: 'text-blue-600',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200',
    badgeClass: 'bg-blue-100 text-blue-700',
    user: { name: 'Alex Chen', avatar: 'AC', course: 'AI Ethics & Society — CS 401', module: 'Module 3: Bias in Machine Learning' },
  },
  [ROLES.HIGHER_ED_INSTRUCTOR]: {
    label: 'Higher Ed Instructor',
    shortLabel: 'Instructor',
    icon: 'BookOpen',
    color: 'hsl(270 55% 50%)',
    colorClass: 'text-purple-600',
    bgClass: 'bg-purple-50',
    borderClass: 'border-purple-200',
    badgeClass: 'bg-purple-100 text-purple-700',
    user: { name: 'Dr. Sarah Miller', avatar: 'SM', course: 'AI Ethics & Society — CS 401', module: 'Module 3: Bias in Machine Learning' },
  },
  [ROLES.K12_TEACHER]: {
    label: 'K12 Teacher',
    shortLabel: 'Teacher',
    icon: 'Users',
    color: 'hsl(152 52% 38%)',
    colorClass: 'text-emerald-600',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    badgeClass: 'bg-emerald-100 text-emerald-700',
    user: { name: 'Ms. Jennifer Park', avatar: 'JP', course: 'Grade 7 Science — Earth Systems', module: 'Chapter 4: Climate & Weather Patterns' },
  },
  [ROLES.K12_STUDENT]: {
    label: 'K12 Student',
    shortLabel: 'K12 Student',
    icon: 'Star',
    color: 'hsl(30 85% 55%)',
    colorClass: 'text-orange-500',
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-200',
    badgeClass: 'bg-orange-100 text-orange-700',
    user: { name: 'Jordan Rivera', avatar: 'JR', course: 'Grade 7 Science — Earth Systems', module: 'Chapter 4: Climate & Weather Patterns' },
  },
};

// === SKILL CLUSTERS per role ===
export const SKILL_CLUSTERS = {
  [ROLES.HIGHER_ED_STUDENT]: [
    {
      id: 'study',
      label: 'Study & Comprehension',
      icon: 'BookOpen',
      skills: [
        { id: 'explain', label: 'Explain This', desc: 'Summarize or re-explain content at any depth', icon: 'Lightbulb' },
        { id: 'ask_content', label: 'Ask the Content', desc: 'Q&A grounded in module materials with citations', icon: 'MessageCircle' },
        { id: 'concept_map', label: 'Key Concepts Map', desc: 'Visual concept map of module topics', icon: 'Network' },
      ]
    },
    {
      id: 'create',
      label: 'Create & Generate',
      icon: 'Sparkles',
      skills: [
        { id: 'flashcards', label: 'Flashcard Forge', desc: 'Auto-generate flashcards from module content', icon: 'CreditCard' },
        { id: 'quiz', label: 'Quiz Me', desc: 'Adaptive practice quiz aligned to module', icon: 'CheckSquare' },
        { id: 'infographic', label: 'Generate Infographic', desc: 'Visual summary of key concepts', icon: 'Image' },
        { id: 'deck', label: 'Build a Deck', desc: 'Presentation slides from module content', icon: 'Layout' },
      ]
    },
    {
      id: 'assignment',
      label: 'Assignment Support',
      icon: 'FileText',
      skills: [
        { id: 'prep_coach', label: 'Prep Coach', desc: 'Assignment preparation coaching', icon: 'Target' },
        { id: 'reviewer', label: 'Assignment Reviewer', desc: 'Rubric-aligned draft feedback', icon: 'CheckCircle' },
        { id: 'research', label: 'Research Assistant', desc: 'Find evidence and sources', icon: 'Search' },
      ]
    },
    {
      id: 'progress',
      label: 'Progress & Path',
      icon: 'TrendingUp',
      skills: [
        { id: 'progress_pulse', label: 'Progress Pulse', desc: 'Course standing snapshot', icon: 'Activity' },
        { id: 'learning_path', label: 'My Learning Path', desc: '7-day personalized study plan', icon: 'Map' },
        { id: 'deadline_watch', label: 'Deadline Watch', desc: 'Upcoming deadlines & prerequisites', icon: 'Clock' },
      ]
    },
  ],
  [ROLES.HIGHER_ED_INSTRUCTOR]: [
    {
      id: 'class_awareness',
      label: 'Class Awareness',
      icon: 'BarChart2',
      skills: [
        { id: 'class_pulse', label: 'Class Pulse', desc: 'Class performance & engagement summary', icon: 'Activity' },
        { id: 'at_risk', label: 'At-Risk Radar', desc: 'Identify students with at-risk patterns', icon: 'AlertTriangle' },
        { id: 'engagement', label: 'Engagement Map', desc: 'Visual engagement across the class', icon: 'BarChart2' },
      ]
    },
    {
      id: 'content_gen',
      label: 'Content Generation',
      icon: 'PenTool',
      skills: [
        { id: 'quiz_builder', label: 'Quiz Builder', desc: 'Generate aligned assessments', icon: 'ClipboardList' },
        { id: 'discussion', label: 'Discussion Prompts', desc: "Bloom's Taxonomy tiered prompts", icon: 'MessageSquare' },
        { id: 'rubric', label: 'Rubric Builder', desc: 'Scoring rubric generation', icon: 'Table' },
        { id: 'student_msg', label: 'Message Students', desc: 'Draft targeted student communication', icon: 'Mail' },
      ]
    },
  ],
  [ROLES.K12_TEACHER]: [
    {
      id: 'intervention',
      label: 'Intervention & Attention',
      icon: 'AlertCircle',
      skills: [
        { id: 'attention_radar', label: 'Attention Radar', desc: 'Students/groups needing attention', icon: 'Radar' },
        { id: 'nudge_composer', label: 'Nudge Composer', desc: 'Draft targeted nudge messages', icon: 'Zap' },
        { id: 'parent_update', label: 'Parent Update', desc: 'Progress summaries for parents', icon: 'Users' },
      ]
    },
    {
      id: 'personalization',
      label: 'Lesson Personalization',
      icon: 'Layers',
      skills: [
        { id: 'lesson_variant', label: 'Lesson Variants', desc: '2-3 variants for different learner profiles', icon: 'Copy' },
        { id: 'alt_path', label: 'Alternative Path', desc: 'Module-level path for student groups', icon: 'GitBranch' },
      ]
    },
    {
      id: 'content_assess',
      label: 'Content & Assessment',
      icon: 'ClipboardCheck',
      skills: [
        { id: 'std_quiz', label: 'Standards Quiz Builder', desc: 'Standards-aligned quiz with scope flags', icon: 'CheckSquare' },
      ]
    },
  ],
  [ROLES.K12_STUDENT]: [
    {
      id: 'understand',
      label: 'Understand & Learn',
      icon: 'Lightbulb',
      skills: [
        { id: 'explain_k12', label: 'Explain This', desc: 'Simple, age-appropriate explanations', icon: 'BookOpen' },
        { id: 'quiz_k12', label: 'Quiz Me', desc: 'Grade-level practice quiz with feedback', icon: 'CheckCircle' },
      ]
    },
    {
      id: 'assignment_help',
      label: 'Assignment Help',
      icon: 'FileText',
      skills: [
        { id: 'assignment_helper', label: 'Assignment Helper', desc: 'Break down instructions in plain steps', icon: 'HelpCircle' },
        { id: 'flashcards_k12', label: 'My Flashcards', desc: 'Flashcards from lesson vocabulary', icon: 'CreditCard' },
      ]
    },
  ],
};

// === CONTEXT per LMS page ===
export const LMS_CONTEXTS = {
  [ROLES.HIGHER_ED_STUDENT]: {
    breadcrumb: ['CS 401', 'Module 3', 'Lesson: Types of Bias'],
    pageType: 'content_page',
    assignment: 'Essay: Algorithmic Fairness — Due in 3 days',
    progress: 68,
    completedItems: 12,
    totalItems: 18,
  },
  [ROLES.HIGHER_ED_INSTRUCTOR]: {
    breadcrumb: ['CS 401', 'Module 3', 'Gradebook'],
    pageType: 'gradebook',
    classSize: 34,
    avgScore: 72,
    atRiskCount: 5,
    lastUpdated: '2 hours ago',
  },
  [ROLES.K12_TEACHER]: {
    breadcrumb: ['Grade 7 Science', 'Chapter 4', 'Class Overview'],
    pageType: 'class_dashboard',
    classSize: 28,
    avgCompletion: 61,
    attentionCount: 7,
    lastUpdated: 'Just now',
  },
  [ROLES.K12_STUDENT]: {
    breadcrumb: ['7th Grade Science', 'Chapter 4', 'Lesson 2'],
    pageType: 'content_page',
    assignment: 'Chapter 4 Quiz — Due tomorrow',
    progress: 45,
    completedItems: 5,
    totalItems: 11,
  },
};

// === INITIAL SUGGESTIONS per role ===
export const INITIAL_SUGGESTIONS = {
  [ROLES.HIGHER_ED_STUDENT]: [
    {
      id: 'explain_bias',
      icon: 'Lightbulb',
      label: 'Explain types of algorithmic bias',
      type: 'study',
      nudge: false,
    },
    {
      id: 'essay_help',
      icon: 'Target',
      label: 'Help me prep for the Algorithmic Fairness essay',
      type: 'assignment',
      nudge: true,
      nudgeText: 'Due in 3 days',
    },
    {
      id: 'quiz_me',
      icon: 'CheckSquare',
      label: 'Quiz me on Module 3 content',
      type: 'create',
      nudge: false,
    },
  ],
  [ROLES.HIGHER_ED_INSTRUCTOR]: [
    {
      id: 'class_pulse',
      icon: 'Activity',
      label: 'Show me class performance summary',
      type: 'class_awareness',
      nudge: false,
    },
    {
      id: 'at_risk',
      icon: 'AlertTriangle',
      label: 'Who are my at-risk students this week?',
      type: 'class_awareness',
      nudge: true,
      nudgeText: '5 students flagged',
    },
    {
      id: 'generate_quiz',
      icon: 'ClipboardList',
      label: 'Build a quiz for Module 3',
      type: 'content_gen',
      nudge: false,
    },
  ],
  [ROLES.K12_TEACHER]: [
    {
      id: 'attention',
      icon: 'AlertCircle',
      label: 'Which students need my attention today?',
      type: 'intervention',
      nudge: true,
      nudgeText: '7 students flagged',
    },
    {
      id: 'nudge_student',
      icon: 'Zap',
      label: 'Draft a nudge for inactive students',
      type: 'intervention',
      nudge: false,
    },
    {
      id: 'lesson_variant',
      icon: 'Copy',
      label: 'Create lesson variants for different reading levels',
      type: 'personalization',
      nudge: false,
    },
  ],
  [ROLES.K12_STUDENT]: [
    {
      id: 'explain_weather',
      icon: 'BookOpen',
      label: "What's the difference between climate and weather?",
      type: 'understand',
      nudge: false,
    },
    {
      id: 'quiz_prep',
      icon: 'CheckCircle',
      label: 'Help me study for tomorrow\'s quiz',
      type: 'understand',
      nudge: true,
      nudgeText: 'Quiz due tomorrow!',
    },
    {
      id: 'assignment_help',
      icon: 'HelpCircle',
      label: 'Explain what my assignment is asking',
      type: 'assignment_help',
      nudge: false,
    },
  ],
};

// === MOCK CONVERSATIONS ===
export const MOCK_CONVERSATIONS = {
  [ROLES.HIGHER_ED_STUDENT]: {
    welcomeMessage: 'Hi Alex! I\'m KAI, your AI learning assistant. I can see you\'re working on **Module 3: Bias in Machine Learning** and have an essay due in 3 days. How can I help you today?',
    history: [
      {
        id: 'c1',
        role: 'user',
        content: 'Can you explain algorithmic bias to me? I want to understand the types better.',
        timestamp: '10:15 AM',
      },
      {
        id: 'c2',
        role: 'assistant',
        content: 'Great question! Let me break down the main types of algorithmic bias from your current module.',
        timestamp: '10:15 AM',
        thinking: {
          visible: false,
          content: 'Context: Module 3 — Bias in ML\nSources: Course reading "Fairness in AI Systems" (Week 3), Barocas & Hardt (2017)\nApproach: Using Simplify mode — breaking into 3 types with examples grounded in module content',
        },
        artifacts: [
          {
            type: 'info_cards',
            title: 'Types of Algorithmic Bias',
            items: [
              { title: 'Historical Bias', desc: 'Occurs when historical data reflects past discrimination. Example: hiring models trained on historical data that excluded women from certain roles.', icon: '📅', color: 'blue' },
              { title: 'Representation Bias', desc: 'Training data under-represents certain groups. Example: facial recognition systems less accurate for darker skin tones.', icon: '👤', color: 'purple' },
              { title: 'Measurement Bias', desc: 'Proxies used to measure constructs are systematically skewed. Example: using ZIP code as a proxy for creditworthiness.', icon: '📊', color: 'teal' },
            ]
          }
        ],
        sources: [
          { label: 'Module 3 Reading: Fairness in AI Systems', page: 'p. 12-18' },
          { label: 'Barocas & Hardt, 2017', page: 'Chapter 2' },
        ],
        actions: [
          { label: 'Generate Flashcards', icon: 'CreditCard', skill: 'flashcards' },
          { label: 'Quiz Me on This', icon: 'CheckSquare', skill: 'quiz' },
        ]
      }
    ]
  },
  [ROLES.HIGHER_ED_INSTRUCTOR]: {
    welcomeMessage: "Good morning, Dr. Miller! I've analyzed your CS 401 class data. There are **5 at-risk students** and the class average on Module 3 is **72%**. What would you like to focus on?",
    history: [
      {
        id: 'i1',
        role: 'user',
        content: 'Show me the at-risk students and what actions I can take.',
        timestamp: '9:05 AM',
      },
      {
        id: 'i2',
        role: 'assistant',
        content: "Here are the 5 students showing at-risk patterns in CS 401. I've identified key signals and suggested next actions for each.",
        timestamp: '9:05 AM',
        thinking: {
          visible: false,
          content: 'Sources: LMS activity data, gradebook, submission history\nSignals: Low scores (<60%), inactivity >7 days, missed assignments\nActions: Ordered by severity',
        },
        artifacts: [
          {
            type: 'at_risk_table',
            title: 'At-Risk Students — CS 401',
            students: [
              { name: 'Marcus Thompson', risk: 'high', signal: 'No activity in 9 days, last score: 41%', action: 'Send encouragement + check-in' },
              { name: 'Priya Sharma', risk: 'high', signal: 'Missed 2 assignments, score dropped 22%', action: 'Schedule office hours' },
              { name: 'James Liu', risk: 'medium', signal: 'Low quiz scores (avg 58%), slow progress', action: 'Suggest tutoring resources' },
              { name: 'Sofia Rodriguez', risk: 'medium', signal: 'Incomplete Module 2, prereq gap', action: 'Prerequisite review nudge' },
              { name: 'Tyler Brooks', risk: 'low', signal: 'Declining engagement last 5 days', action: 'Motivational message' },
            ]
          }
        ],
        actions: [
          { label: 'Draft Messages for All', icon: 'Mail', skill: 'student_msg' },
          { label: 'Full Class Report', icon: 'BarChart2', skill: 'class_pulse' },
        ]
      }
    ]
  },
  [ROLES.K12_TEACHER]: {
    welcomeMessage: "Hi Ms. Park! I've scanned your Grade 7 Science class. **7 students** need your attention today — 3 are at risk of falling behind on Chapter 4. Want me to show you who and suggest next steps?",
    history: [
      {
        id: 't1',
        role: 'user',
        content: 'Yes, show me who needs attention and draft a nudge message for the inactive ones.',
        timestamp: '8:30 AM',
      },
      {
        id: 't2',
        role: 'assistant',
        content: "Here are the students who need your attention, grouped by reason. I've also drafted a nudge message you can review and send.",
        timestamp: '8:30 AM',
        thinking: {
          visible: false,
          content: 'Scanned: Completion %, quiz scores, login history, standards coverage\nGrouped by: Inactivity, Low scores, Incomplete standards\nAge-appropriate language: Grade 7 level',
        },
        artifacts: [
          {
            type: 'attention_groups',
            title: 'Students Needing Attention',
            groups: [
              {
                label: 'Inactive 5+ days',
                color: 'red',
                students: ['Marcus D.', 'Lily T.', 'Aiden K.'],
                action: 'Nudge message',
              },
              {
                label: 'Low quiz scores (<60%)',
                color: 'orange',
                students: ['Sofia M.', 'James P.'],
                action: 'Suggest review',
              },
              {
                label: 'Incomplete standards',
                color: 'yellow',
                students: ['Priya L.', 'Tyler B.'],
                action: 'Alternative path',
              },
            ]
          },
          {
            type: 'nudge_draft',
            title: 'Nudge Message Draft',
            to: 'Marcus D., Lily T., Aiden K.',
            content: "Hey! Just checking in — I noticed you haven\'t been on in a few days. Chapter 4 is super interesting and I\'d hate for you to miss out. 😊 Let me know if anything is getting in the way — I\'m here to help!",
            tone: 'Warm & encouraging',
            persona: 'Grade 7 appropriate',
          }
        ],
        actions: [
          { label: 'Send Nudge', icon: 'Zap', skill: 'nudge_composer' },
          { label: 'Generate Lesson Variants', icon: 'Copy', skill: 'lesson_variant' },
          { label: 'Draft Parent Note', icon: 'Users', skill: 'parent_update' },
        ]
      }
    ]
  },
  [ROLES.K12_STUDENT]: {
    welcomeMessage: "Hi Jordan! 👋 I'm KAI, your learning helper. You have a **science quiz tomorrow** on Climate & Weather. Let's make sure you feel ready! What do you need help with?",
    history: [
      {
        id: 's1',
        role: 'user',
        content: "I don't really get the difference between climate and weather. Can you explain it?",
        timestamp: '4:15 PM',
      },
      {
        id: 's2',
        role: 'assistant',
        content: 'Of course! Here\'s an easy way to think about it — no confusing science words, I promise! 😊',
        timestamp: '4:15 PM',
        thinking: {
          visible: false,
          content: 'Grade 7 level explanation\nUsing analogies and relatable examples\nGrounded in Chapter 4 lesson content',
        },
        artifacts: [
          {
            type: 'simple_explain',
            title: 'Climate vs. Weather — Simply Explained',
            analogy: '🧥 Think of it like this: **Weather** is what you wear today. **Climate** is what\'s in your closet.',
            points: [
              { icon: '⛅', term: 'Weather', desc: 'What\'s happening outside RIGHT NOW. Is it rainy? Sunny? Hot? Cold? Weather can change in an hour!' },
              { icon: '🗺️', term: 'Climate', desc: 'The usual pattern of weather in a place over many years. "Seattle is rainy" = climate. "It\'s raining today in Seattle" = weather.' },
            ],
            funFact: '🌍 The Sahara Desert gets very little rain each year — that\'s its CLIMATE. But it can still have a rainy day — that\'s WEATHER!'
          }
        ],
        actions: [
          { label: 'Make Flashcards for This', icon: 'CreditCard', skill: 'flashcards_k12' },
          { label: 'Quiz Me!', icon: 'CheckCircle', skill: 'quiz_k12' },
        ]
      }
    ]
  },
};

// === PER-MESSAGE SUGGESTED REPLIES ===
// Shown as chips below each AI response to reduce typing
export const MESSAGE_SUGGESTIONS = {
  [ROLES.HIGHER_ED_STUDENT]: {
    default: [
      'Make flashcards from this',
      'Explain more simply',
      'Quiz me on this',
    ],
    study: ['Give me an example', 'How does this relate to my essay?', 'What are the key takeaways?'],
    create: ['Show me the next card', 'Quiz me on these', 'Explain the hardest one'],
    assignment: ['Review my draft', 'What sources should I use?', 'Help me structure this'],
    progress: ['What should I do next?', 'Show my upcoming deadlines', 'Create a study plan'],
  },
  [ROLES.HIGHER_ED_INSTRUCTOR]: {
    default: ['Draft a message to them', 'Show full class report', 'Build a quiz for this module'],
    class_awareness: ['Who needs a message today?', 'Show week-over-week trend', 'Export this report'],
    content_gen: ['Add one more criterion', 'Make it harder', 'Send to students'],
  },
  [ROLES.K12_TEACHER]: {
    default: ['Create lesson variants for them', 'Draft a parent note', 'Show the whole class'],
    intervention: ['Send the nudge now', 'Schedule a check-in', 'Notify the counselor'],
    personalization: ['Preview the simplified path', 'Assign to those students', 'Add more scaffolding'],
  },
  [ROLES.K12_STUDENT]: {
    default: ['Show me an example', 'Make flashcards!', 'Quiz me on this 🎯'],
    understand: ['Say it even simpler', 'Why does this matter?', 'What will be on the quiz?'],
    assignment_help: ['What do I do first?', 'Can you give me a hint?', 'Check my answer'],
  },
};

// === CONVERSATION FLOWS for interactive responses ===
export const QUICK_REPLIES = {
  [ROLES.HIGHER_ED_STUDENT]: [
    'Explain this more simply',
    'Generate flashcards on this',
    'Quiz me on bias types',
    'Help me with my essay',
    'Show my progress',
  ],
  [ROLES.HIGHER_ED_INSTRUCTOR]: [
    'Draft a message to Marcus',
    'Build a Module 3 quiz',
    'Show full class report',
    'Generate a rubric for the essay',
    'Create discussion prompts',
  ],
  [ROLES.K12_TEACHER]: [
    'Create lesson variants for Sofia',
    'Draft parent note for Marcus',
    'Build a standards-aligned quiz',
    'Show alternative learning path',
    'See full class dashboard',
  ],
  [ROLES.K12_STUDENT]: [
    'Make it even simpler!',
    'Show me an example',
    'Quiz me on this',
    'What else is on the quiz?',
    'Make flashcards',
  ],
};

export const AI_RESPONSES = {
  flashcards: {
    type: 'flashcards',
    title: 'Flashcard Forge — Bias in ML',
    cards: [
      { front: 'What is Historical Bias?', back: 'When training data reflects past discrimination or societal inequalities, embedding those patterns into AI systems.' },
      { front: 'What is Representation Bias?', back: 'Occurs when training data under-represents certain groups, leading to worse model performance for those groups.' },
      { front: 'What is Measurement Bias?', back: 'When a proxy used to measure a concept is systematically skewed for certain groups (e.g., ZIP code as creditworthiness).' },
      { front: 'What is Deployment Bias?', back: 'When a model is used in a context different from where it was trained, causing unexpected failures.' },
    ]
  },
  quiz: {
    type: 'quiz',
    title: 'Quick Quiz — Algorithmic Bias',
    questions: [
      {
        q: 'A hiring algorithm trained on historical data from 1990-2010 continues to show bias against female candidates. What type of bias is this?',
        options: ['A. Measurement Bias', 'B. Historical Bias', 'C. Deployment Bias', 'D. Sampling Bias'],
        correct: 1,
        explanation: 'This is Historical Bias — the training data reflects past gender discrimination in hiring.'
      },
      {
        q: 'A facial recognition system performs 95% accuracy on light-skinned faces but only 68% on dark-skinned faces. This is an example of:',
        options: ['A. Representation Bias', 'B. Label Bias', 'C. Historical Bias', 'D. Confirmation Bias'],
        correct: 0,
        explanation: 'Representation Bias — the training dataset likely had fewer images of dark-skinned individuals.'
      },
    ]
  },
  flashcards_k12: {
    type: 'flashcards',
    title: 'My Flashcards — Climate & Weather',
    cards: [
      { front: 'What is WEATHER?', back: 'The current conditions in the atmosphere — like temperature, rain, wind. It changes day to day!' },
      { front: 'What is CLIMATE?', back: 'The average weather pattern in a place over many years. It tells us what weather to expect in that region.' },
      { front: 'What causes wind?', back: 'Differences in air pressure! Air moves from high pressure areas to low pressure areas, creating wind.' },
      { front: 'What is precipitation?', back: 'Any water that falls from clouds — rain, snow, sleet, or hail!' },
    ]
  },
  quiz_k12: {
    type: 'quiz',
    title: 'Practice Quiz — Climate & Weather',
    questions: [
      {
        q: 'It is sunny in Miami today. Is this describing climate or weather?',
        options: ['A. Climate', 'B. Weather', 'C. Both', 'D. Neither'],
        correct: 1,
        explanation: 'Weather! It\'s describing what\'s happening TODAY, not the usual pattern over years.'
      },
      {
        q: 'The Sahara Desert gets very little rain every year. This is an example of:',
        options: ['A. Weather', 'B. Precipitation', 'C. Climate', 'D. Temperature'],
        correct: 2,
        explanation: 'Climate! We\'re talking about what usually happens over many years in that region.'
      },
    ]
  },
  rubric: {
    type: 'rubric',
    title: 'Rubric — Algorithmic Fairness Essay',
    criteria: [
      { name: 'Argument Clarity', excellent: 'Central argument clearly stated and consistently supported', good: 'Argument present but occasionally unclear', needs_work: 'Argument vague or absent' },
      { name: 'Use of Evidence', excellent: 'Multiple scholarly sources correctly cited and integrated', good: 'Some evidence used but inconsistently cited', needs_work: 'Little or no evidence presented' },
      { name: 'Critical Analysis', excellent: 'Deep analysis shows nuanced understanding of trade-offs', good: 'Some analysis but surface-level in places', needs_work: 'Mostly descriptive, lacks analysis' },
      { name: 'Technical Accuracy', excellent: 'All technical claims are accurate and well-explained', good: 'Minor inaccuracies in technical content', needs_work: 'Significant technical errors' },
    ]
  },
  lesson_variants: {
    type: 'lesson_variants',
    title: 'Lesson Variants — Climate & Weather Patterns',
    variants: [
      {
        label: 'Standard Level',
        readingLevel: 'Grade 7',
        style: 'Visual + Text',
        desc: 'Core lesson with diagrams, cause-effect charts, and summary questions',
        targetStudents: 'Most of the class'
      },
      {
        label: 'Simplified Path',
        readingLevel: 'Grade 5',
        style: 'Story-based + Examples',
        desc: 'Shorter sentences, relatable stories, and more guided examples with step-by-step support',
        targetStudents: 'Marcus D., Lily T., 3 others'
      },
      {
        label: 'Enrichment Path',
        readingLevel: 'Grade 9',
        style: 'Data analysis',
        desc: 'Includes real weather data analysis, climate modeling concepts, and extension research prompts',
        targetStudents: 'Priya L., 2 others'
      },
    ]
  }
};
