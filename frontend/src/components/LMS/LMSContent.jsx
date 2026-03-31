import React from 'react';
import { ROLES, ROLE_CONFIG, LMS_CONTEXTS } from '../../data/kaiData';
import { Badge } from '../ui/badge';
import {
  Clock, BookOpen, FileText, CheckCircle, AlertCircle, TrendingUp,
  Users, BarChart2, Calendar, PlayCircle, ChevronRight, Star,
  Award, Download, ExternalLink, Bell, Activity, Search, Settings, Lock
} from 'lucide-react';

// === Higher Ed Student Content ===
const HigherEdStudentContent = () => (
  <div className="flex flex-col gap-6">
    {/* Header */}
    <div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
        <span>CS 401</span>
        <ChevronRight size={10} />
        <span>Module 3</span>
        <ChevronRight size={10} />
        <span className="text-foreground font-medium">Types of Algorithmic Bias</span>
      </div>
      <h1 className="text-2xl font-heading font-bold text-foreground">Types of Algorithmic Bias</h1>
      <div className="flex items-center gap-4 mt-2">
        <div className="flex items-center gap-1.5">
          <Clock size={13} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">45 min read</span>
        </div>
        <div className="flex items-center gap-1.5">
          <BookOpen size={13} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Lesson 3.2 of 6</span>
        </div>
        <Badge variant="secondary" className="text-xs">In Progress</Badge>
      </div>
    </div>

    {/* Assignment Alert */}
    <div className="rounded-xl p-4 flex items-start gap-3" style={{ background: 'hsl(38 85% 55% / 0.08)', border: '1px solid hsl(38 85% 55% / 0.25)' }}>
      <AlertCircle size={16} style={{ color: 'hsl(38 80% 45%)' }} className="flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold" style={{ color: 'hsl(38 75% 35%)' }}>Essay Due in 3 Days</p>
        <p className="text-sm text-muted-foreground mt-0.5">Algorithmic Fairness — 1,500 words min. Make sure you've completed Module 3 before starting.</p>
      </div>
    </div>

    {/* Progress */}
    <div className="grid grid-cols-3 gap-3">
      {[
        { label: 'Module Progress', value: '68%', icon: TrendingUp, color: 'text-primary' },
        { label: 'Completed', value: '12/18', icon: CheckCircle, color: 'text-success' },
        { label: 'Days to Deadline', value: '3', icon: Clock, color: 'text-warning' },
      ].map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div key={i} className="rounded-xl p-3 bg-card border border-border text-center">
            <Icon size={16} className={`${stat.color} mx-auto mb-1.5`} />
            <div className="text-lg font-bold font-heading text-foreground">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        );
      })}
    </div>

    {/* Content */}
    <div className="prose-custom">
      <h2 className="text-lg font-heading font-semibold text-foreground mb-3">Introduction</h2>
      <p className="text-sm text-foreground/80 leading-relaxed mb-4">
        Algorithmic bias refers to systematic and repeatable errors in a computer system that create unfair outcomes,
        such as privileging one group over others. Unlike random errors, biases are consistent patterns that emerge
        from flawed assumptions in the machine learning process.
      </p>
      <p className="text-sm text-foreground/80 leading-relaxed mb-4">
        Understanding the different types of bias is critical for building fair AI systems. In this lesson,
        we explore the root causes, manifestations, and mitigation strategies for algorithmic bias.
      </p>

      <h2 className="text-lg font-heading font-semibold text-foreground mb-3">Key Reading: Fairness in AI Systems</h2>
      <div className="rounded-xl border border-border p-4 bg-muted/30 flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <FileText size={18} className="text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">Barocas, S. & Hardt, M. — Fairness and ML</p>
          <p className="text-xs text-muted-foreground">Required reading • Chapter 2 — pp. 12–42</p>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline">
          Open <ExternalLink size={11} />
        </button>
      </div>

      {/* Module items */}
      <h2 className="text-lg font-heading font-semibold text-foreground mb-3">Module Items</h2>
      <div className="flex flex-col gap-2">
        {[
          { title: 'Introduction to Bias', type: 'Video', done: true, time: '12 min' },
          { title: 'Types of Algorithmic Bias', type: 'Reading', done: false, time: '45 min', active: true },
          { title: 'Case Study: COMPAS Algorithm', type: 'Case Study', done: false, time: '20 min' },
          { title: 'Fairness Metrics', type: 'Reading', done: false, time: '30 min', locked: true },
          { title: 'Module 3 Quiz', type: 'Quiz', done: false, time: '20 min', locked: true },
        ].map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
              item.active
                ? 'border-primary/40 bg-primary/5'
                : item.done
                ? 'border-success/30 bg-success/5'
                : item.locked
                ? 'border-border bg-muted/30 opacity-60'
                : 'border-border bg-card hover:border-border hover:bg-muted/30'
            }`}
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
              item.done ? 'bg-success/15' : item.active ? 'bg-primary/15' : 'bg-muted'
            }`}>
              {item.done ? (
                <CheckCircle size={13} className="text-success" />
              ) : item.locked ? (
                <Lock size={11} className="text-muted-foreground" />
              ) : item.active ? (
                <PlayCircle size={13} className="text-primary" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-muted-foreground" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${
                item.active ? 'text-primary' : 'text-foreground'
              }`}>{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.type} · {item.time}</p>
            </div>
            {item.active && (
              <Badge className="text-xs" style={{ background: 'hsl(var(--primary) / 0.1)', color: 'hsl(var(--primary))' }}>
                Current
              </Badge>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// === Higher Ed Instructor Content ===
const HigherEdInstructorContent = () => (
  <div className="flex flex-col gap-6">
    <div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
        <span>CS 401</span>
        <ChevronRight size={10} />
        <span className="text-foreground font-medium">Gradebook — Module 3</span>
      </div>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">AI Ethics & Society</h1>
          <p className="text-sm text-muted-foreground mt-1">CS 401 · Section 02 · Fall 2025 · 34 students</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">
            <Download size={13} /> Export
          </button>
        </div>
      </div>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-4 gap-3">
      {[
        { label: 'Class Avg', value: '72%', icon: BarChart2, color: 'text-primary', sub: '↓ 4% from M2' },
        { label: 'Submissions', value: '29/34', icon: CheckCircle, color: 'text-success', sub: '5 missing' },
        { label: 'At-Risk', value: '5', icon: AlertCircle, color: 'text-destructive', sub: 'Need attention' },
        { label: 'Inactive 7d+', value: '3', icon: Activity, color: 'text-warning', sub: 'No recent login' },
      ].map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div key={i} className="rounded-xl p-3 bg-card border border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{stat.label}</span>
              <Icon size={14} className={stat.color} />
            </div>
            <div className="text-2xl font-bold font-heading text-foreground">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{stat.sub}</div>
          </div>
        );
      })}
    </div>

    {/* Gradebook table */}
    <div>
      <h2 className="text-base font-heading font-semibold text-foreground mb-3">Module 3 Gradebook</h2>
      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">Student</th>
              <th className="text-center px-3 py-2.5 text-xs font-semibold text-muted-foreground">Quiz 1</th>
              <th className="text-center px-3 py-2.5 text-xs font-semibold text-muted-foreground">Quiz 2</th>
              <th className="text-center px-3 py-2.5 text-xs font-semibold text-muted-foreground">Essay</th>
              <th className="text-center px-3 py-2.5 text-xs font-semibold text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[
              { name: 'Alex Chen', q1: 88, q2: 82, essay: 'Submitted', status: 'on_track' },
              { name: 'Marcus Thompson', q1: 41, q2: null, essay: 'Missing', status: 'at_risk' },
              { name: 'Priya Sharma', q1: 76, q2: 58, essay: 'Missing', status: 'at_risk' },
              { name: 'Emma Davis', q1: 94, q2: 91, essay: 'Submitted', status: 'on_track' },
              { name: 'James Liu', q1: 62, q2: 55, essay: 'Draft', status: 'watch' },
              { name: 'Sofia Rodriguez', q1: 71, q2: null, essay: 'Missing', status: 'at_risk' },
            ].map((s, i) => (
              <tr key={i} className={`text-sm ${
                s.status === 'at_risk' ? 'bg-destructive/3' : ''
              }`}>
                <td className="px-4 py-2.5 font-medium text-foreground">{s.name}</td>
                <td className="text-center px-3 py-2.5">
                  <span className={`text-sm font-medium ${
                    s.q1 >= 80 ? 'text-success' : s.q1 >= 60 ? 'text-foreground' : 'text-destructive'
                  }`}>{s.q1}%</span>
                </td>
                <td className="text-center px-3 py-2.5">
                  {s.q2 ? (
                    <span className={`text-sm font-medium ${
                      s.q2 >= 80 ? 'text-success' : s.q2 >= 60 ? 'text-foreground' : 'text-destructive'
                    }`}>{s.q2}%</span>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>
                <td className="text-center px-3 py-2.5">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    s.essay === 'Submitted' ? 'bg-success/12 text-success'
                    : s.essay === 'Missing' ? 'bg-destructive/12 text-destructive'
                    : 'bg-warning/12 text-warning/80'
                  }`}>{s.essay}</span>
                </td>
                <td className="text-center px-3 py-2.5">
                  <div className={`inline-flex items-center gap-1 ${
                    s.status === 'at_risk' ? 'text-destructive'
                    : s.status === 'watch' ? 'text-warning'
                    : 'text-success'
                  }`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    <span className="text-xs capitalize">{s.status.replace('_', ' ')}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// === K12 Teacher Content ===
const K12TeacherContent = () => (
  <div className="flex flex-col gap-6">
    <div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
        <span>Grade 7 Science</span>
        <ChevronRight size={10} />
        <span className="text-foreground font-medium">Class Overview</span>
      </div>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Earth Systems</h1>
          <p className="text-sm text-muted-foreground mt-1">Chapter 4: Climate & Weather Patterns · 28 students · Room 112</p>
        </div>
      </div>
    </div>

    {/* Class stats */}
    <div className="grid grid-cols-4 gap-3">
      {[
        { label: 'Avg Completion', value: '61%', icon: TrendingUp, color: 'text-primary' },
        { label: 'Need Attention', value: '7', icon: AlertCircle, color: 'text-warning' },
        { label: 'On Track', value: '19', icon: CheckCircle, color: 'text-success' },
        { label: 'Quiz Avg', value: '68%', icon: BarChart2, color: 'text-primary' },
      ].map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div key={i} className="rounded-xl p-3 bg-card border border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{stat.label}</span>
              <Icon size={14} className={stat.color} />
            </div>
            <div className="text-2xl font-bold font-heading text-foreground">{stat.value}</div>
          </div>
        );
      })}
    </div>

    {/* Student roster */}
    <div>
      <h2 className="text-base font-heading font-semibold text-foreground mb-3">Student Progress Overview</h2>
      <div className="flex flex-col gap-2">
        {[
          { name: 'Aiden K.', completion: 20, quiz: 52, lastSeen: '9 days ago', status: 'inactive' },
          { name: 'Sofia M.', completion: 45, quiz: 48, lastSeen: '2 days ago', status: 'low_score' },
          { name: 'Priya L.', completion: 55, quiz: 71, lastSeen: 'Today', status: 'incomplete_std' },
          { name: 'Marcus D.', completion: 15, quiz: 45, lastSeen: '7 days ago', status: 'inactive' },
          { name: 'James P.', completion: 60, quiz: 55, lastSeen: '1 day ago', status: 'low_score' },
          { name: 'Emma R.', completion: 90, quiz: 88, lastSeen: 'Today', status: 'on_track' },
          { name: 'Lily T.', completion: 10, quiz: null, lastSeen: '6 days ago', status: 'inactive' },
          { name: 'Tyler B.', completion: 80, quiz: 76, lastSeen: 'Today', status: 'on_track' },
        ].map((student, i) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card hover:bg-muted/30 transition-colors">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground flex-shrink-0"
              style={{ background: 'var(--gradient-kai)' }}
            >
              {student.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-foreground">{student.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  student.status === 'inactive' ? 'bg-destructive/10 text-destructive'
                  : student.status === 'low_score' ? 'bg-warning/12 text-warning/80'
                  : student.status === 'incomplete_std' ? 'bg-blue-50 text-blue-600'
                  : 'bg-success/10 text-success'
                }`}>
                  {student.status === 'inactive' ? 'Inactive'
                  : student.status === 'low_score' ? 'Low scores'
                  : student.status === 'incomplete_std' ? 'Incomplete std'
                  : 'On track'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs text-muted-foreground">Completion</span>
                    <span className="text-xs font-medium text-foreground">{student.completion}%</span>
                  </div>
                  <div className="kai-progress h-1.5">
                    <div className="kai-progress-fill h-full" style={{ width: `${student.completion}%` }} />
                  </div>
                </div>
                <div className="text-xs text-muted-foreground whitespace-nowrap">Last: {student.lastSeen}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// === K12 Student Content ===
const K12StudentContent = () => (
  <div className="flex flex-col gap-6">
    <div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
        <span>7th Grade Science</span>
        <ChevronRight size={10} />
        <span>Chapter 4</span>
        <ChevronRight size={10} />
        <span className="text-foreground font-medium">Lesson 2: Climate Patterns</span>
      </div>
      <h1 className="text-2xl font-heading font-bold text-foreground">Climate & Weather Patterns</h1>
      <div className="flex items-center gap-3 mt-2">
        <div className="flex items-center gap-1.5">
          <Clock size={13} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">~20 min</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Star size={13} className="text-warning" />
          <span className="text-sm text-muted-foreground">Lesson 2 of 5</span>
        </div>
      </div>
    </div>

    {/* Quiz alert */}
    <div className="rounded-xl p-4 flex items-start gap-3" style={{ background: 'hsl(0 70% 50% / 0.07)', border: '1px solid hsl(0 70% 50% / 0.2)' }}>
      <Bell size={16} className="text-destructive flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-destructive">Chapter 4 Quiz — Due Tomorrow!</p>
        <p className="text-sm text-muted-foreground mt-0.5">Don't forget to study Climate & Weather Patterns before the quiz.</p>
      </div>
    </div>

    {/* My progress */}
    <div className="grid grid-cols-3 gap-3">
      {[
        { label: 'My Progress', value: '45%', icon: TrendingUp, color: 'text-primary' },
        { label: 'Lessons Done', value: '5/11', icon: CheckCircle, color: 'text-success' },
        { label: 'My Streak', value: '4 days', icon: Star, color: 'text-warning' },
      ].map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div key={i} className="rounded-xl p-3 bg-card border border-border text-center">
            <Icon size={16} className={`${stat.color} mx-auto mb-1.5`} />
            <div className="text-lg font-bold font-heading text-foreground">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        );
      })}
    </div>

    {/* Lesson content */}
    <div>
      <h2 className="text-lg font-heading font-semibold text-foreground mb-3">Today's Lesson</h2>
      <p className="text-sm text-foreground/80 leading-relaxed mb-4">
        Have you ever wondered why it's always cold in Alaska but hot in Miami?
        Or why some places get rain every day but others are dry for months?
        That's what <strong>climate</strong> is all about!
      </p>
      <p className="text-sm text-foreground/80 leading-relaxed mb-4">
        In this lesson, we'll learn the difference between <strong>weather</strong> and <strong>climate</strong>,
        and explore what makes different parts of the world have different kinds of weather patterns.
      </p>

      {/* Lesson chapters */}
      <div className="flex flex-col gap-2">
        {[
          { title: 'Weather vs. Climate', done: true },
          { title: 'Types of Climate Zones', done: true },
          { title: 'What Causes Wind?', done: false, active: true },
          { title: 'Precipitation & Clouds', done: false },
          { title: 'Chapter Quiz', done: false, locked: true },
        ].map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
              item.active ? 'border-primary/40 bg-primary/5'
              : item.done ? 'border-success/30 bg-success/5'
              : item.locked ? 'border-border bg-muted/30 opacity-60'
              : 'border-border bg-card'
            }`}
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
              item.done ? 'bg-success/15'
              : item.active ? 'bg-primary/15'
              : 'bg-muted'
            }`}>
              {item.done ? <CheckCircle size={13} className="text-success" />
              : item.locked ? <Lock size={11} className="text-muted-foreground" />
              : item.active ? <PlayCircle size={13} className="text-primary" />
              : <div className="w-2 h-2 rounded-full bg-muted-foreground" />}
            </div>
            <span className={`text-sm font-medium ${
              item.active ? 'text-primary' : 'text-foreground'
            }`}>{item.title}</span>
            {item.active && <Badge style={{ background: 'hsl(var(--primary) / 0.1)', color: 'hsl(var(--primary))' }} className="ml-auto text-xs">Current</Badge>}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const LMSContent = ({ activeRole }) => {
  const contentMap = {
    [ROLES.HIGHER_ED_STUDENT]: HigherEdStudentContent,
    [ROLES.HIGHER_ED_INSTRUCTOR]: HigherEdInstructorContent,
    [ROLES.K12_TEACHER]: K12TeacherContent,
    [ROLES.K12_STUDENT]: K12StudentContent,
  };

  const ContentComponent = contentMap[activeRole] || HigherEdStudentContent;

  const breadcrumb = {
    [ROLES.HIGHER_ED_STUDENT]: ['AI Ethics & Society', 'Modules', 'Module 3'],
    [ROLES.HIGHER_ED_INSTRUCTOR]: ['AI Ethics & Society', 'Grades'],
    [ROLES.K12_TEACHER]: ['Grade 7 Science', 'Modules', 'Chapter 4'],
    [ROLES.K12_STUDENT]: ['7th Grade Science', 'Modules', 'Chapter 4'],
  }[activeRole] || [];

  return (
    <div className="flex-1 overflow-y-auto kai-scroll bg-white">
      {/* Canvas-style top bar */}
      <div className="canvas-top-bar sticky top-0 z-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          {breadcrumb.map((crumb, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight size={12} className="text-muted-foreground/50 flex-shrink-0" />}
              <span className={`text-sm truncate ${
                i === breadcrumb.length - 1
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground cursor-pointer'
              }`}>
                {crumb}
              </span>
            </React.Fragment>
          ))}
        </div>

        {/* Top-right actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-border text-muted-foreground hover:bg-muted transition-colors">
            <Search size={12} /> Search
          </button>
          <button className="relative w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors">
            <Bell size={15} className="text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive border-2 border-white" />
          </button>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: 'hsl(var(--canvas-brand))' }}
          >
            {ROLE_CONFIG[activeRole]?.user?.avatar || 'U'}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="px-8 py-6 max-w-4xl">
        <ContentComponent />
      </div>
    </div>
  );
};
