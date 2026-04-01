// LMS Context Data - Used by KAI to generate contextual responses

export const LMS_CONTEXT_DATA = {
  higher_ed_student: {
    course: "CS 401 - AI Ethics & Society",
    module: "Module 3: Types of Algorithmic Bias",
    currentLesson: "Lesson 3.2 - Types of Algorithmic Bias",
    stats: {
      moduleProgress: "68%",
      completed: "12/18",
      daysToDeadline: 3
    },
    upcomingAssignment: {
      title: "Essay on Algorithmic Fairness",
      dueIn: "3 days",
      requirements: "1,500 words minimum"
    },
    readings: [
      "Barocas, S. & Hardt, M. — Fairness and ML (Chapter 2, pp. 12-42)"
    ]
  },

  higher_ed_instructor: {
    course: "CS 401 - AI Ethics & Society",
    section: "Fall 2025",
    totalStudents: 42,
    moduleStats: {
      avgCompletion: "73%",
      onTrack: 28,
      needsAttention: 14,
      avgQuizScore: "78%"
    },
    recentActivity: [
      "23 students completed Module 3 quiz",
      "Essay submissions due in 3 days",
      "12 students viewed recorded lecture"
    ],
    atRiskStudents: [
      { name: "Alex Martinez", completion: 42, lastActive: "8 days ago", quizAvg: 58 },
      { name: "Jordan Lee", completion: 35, lastActive: "5 days ago", quizAvg: 62 },
      { name: "Taylor Kim", completion: 48, lastActive: "4 days ago", quizAvg: 65 }
    ]
  },

  k12_teacher: {
    class: "Grade 7 Science",
    chapter: "Chapter 4: Climate & Weather Patterns",
    room: "Room 112",
    totalStudents: 28,
    classStats: {
      avgCompletion: "61%",
      needAttention: 7,
      onTrack: 19,
      quizAvg: "68%"
    },
    students: [
      { name: "Aiden K.", completion: 20, quiz: 52, lastSeen: "9 days ago", status: "Inactive" },
      { name: "Sofia M.", completion: 45, quiz: 48, lastSeen: "2 days ago", status: "Low scores" },
      { name: "Priya L.", completion: 55, quiz: 71, lastSeen: "Today", status: "Incomplete std" },
      { name: "Marcus D.", completion: 15, quiz: 45, lastSeen: "7 days ago", status: "Inactive" },
      { name: "James P.", completion: 60, quiz: 55, lastSeen: "1 day ago", status: "Low scores" },
      { name: "Emma R.", completion: 90, quiz: 88, lastSeen: "Today", status: "On track" },
      { name: "Lily T.", completion: 10, quiz: null, lastSeen: "6 days ago", status: "Inactive" },
      { name: "Tyler B.", completion: 80, quiz: 76, lastSeen: "Today", status: "On track" },
      { name: "Maya J.", completion: 75, quiz: 82, lastSeen: "Today", status: "On track" },
      { name: "Noah P.", completion: 65, quiz: 70, lastSeen: "1 day ago", status: "On track" }
    ],
    upcomingQuiz: {
      title: "Chapter 4 Quiz",
      dueIn: "Tomorrow",
      topic: "Climate & Weather Patterns"
    }
  },

  k12_student: {
    grade: "7th Grade Science",
    chapter: "Chapter 4: Climate & Weather Patterns",
    currentLesson: "Lesson 2: Climate Patterns",
    myProgress: {
      completion: 65,
      quizScore: 72,
      streak: "5 days"
    },
    upcomingQuiz: {
      title: "Chapter 4 Quiz",
      dueIn: "Tomorrow",
      topic: "Climate & Weather Patterns"
    },
    recentActivities: [
      "Completed Lesson 1: Weather Systems",
      "Scored 72% on Practice Quiz",
      "Watched video: How Hurricanes Form"
    ]
  }
};
