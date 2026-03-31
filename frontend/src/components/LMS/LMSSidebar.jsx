import React, { useState } from 'react';
import {
  LayoutDashboard, BookOpen, Calendar, Inbox, Clock, HelpCircle,
  Users, BarChart2, FileText, MessageSquare, Settings, Star,
  CheckSquare, Bell, Layers, GraduationCap, Home, Folder,
  ClipboardList, TrendingUp, ChevronDown
} from 'lucide-react';
import { ROLE_CONFIG, ROLES } from '../../data/kaiData';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

// Canvas global icon rail items per role
const globalNavByRole = {
  [ROLES.HIGHER_ED_STUDENT]: [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
    { icon: BookOpen, label: 'Courses', id: 'courses', active: true },
    { icon: Users, label: 'Groups', id: 'groups' },
    { icon: Calendar, label: 'Calendar', id: 'calendar' },
    { icon: Inbox, label: 'Inbox', id: 'inbox', badge: '3' },
    { icon: Clock, label: 'History', id: 'history' },
  ],
  [ROLES.HIGHER_ED_INSTRUCTOR]: [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
    { icon: BookOpen, label: 'Courses', id: 'courses', active: true },
    { icon: Users, label: 'Groups', id: 'groups' },
    { icon: Calendar, label: 'Calendar', id: 'calendar' },
    { icon: Inbox, label: 'Inbox', id: 'inbox', badge: '5' },
    { icon: Clock, label: 'History', id: 'history' },
  ],
  [ROLES.K12_TEACHER]: [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
    { icon: BookOpen, label: 'Classes', id: 'courses', active: true },
    { icon: Users, label: 'Groups', id: 'groups' },
    { icon: Calendar, label: 'Calendar', id: 'calendar' },
    { icon: Inbox, label: 'Inbox', id: 'inbox', badge: '2' },
    { icon: Clock, label: 'History', id: 'history' },
  ],
  [ROLES.K12_STUDENT]: [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
    { icon: BookOpen, label: 'Courses', id: 'courses', active: true },
    { icon: Calendar, label: 'Calendar', id: 'calendar' },
    { icon: Inbox, label: 'Inbox', id: 'inbox' },
    { icon: Clock, label: 'History', id: 'history' },
  ],
};

// Canvas course-specific nav per role
const courseNavByRole = {
  [ROLES.HIGHER_ED_STUDENT]: [
    { icon: Home, label: 'Home', id: 'home' },
    { icon: Bell, label: 'Announcements', id: 'announcements', badge: '1' },
    { icon: Layers, label: 'Modules', id: 'modules', active: true },
    { icon: FileText, label: 'Assignments', id: 'assignments', badge: '2' },
    { icon: BarChart2, label: 'Grades', id: 'grades' },
    { icon: Users, label: 'People', id: 'people' },
    { icon: MessageSquare, label: 'Discussions', id: 'discussions' },
    { icon: Folder, label: 'Files', id: 'files' },
  ],
  [ROLES.HIGHER_ED_INSTRUCTOR]: [
    { icon: Home, label: 'Home', id: 'home' },
    { icon: Bell, label: 'Announcements', id: 'announcements' },
    { icon: Layers, label: 'Modules', id: 'modules' },
    { icon: FileText, label: 'Assignments', id: 'assignments' },
    { icon: ClipboardList, label: 'Grades', id: 'grades', active: true },
    { icon: Users, label: 'People', id: 'people' },
    { icon: MessageSquare, label: 'Discussions', id: 'discussions' },
    { icon: BarChart2, label: 'Analytics', id: 'analytics' },
    { icon: Folder, label: 'Files', id: 'files' },
  ],
  [ROLES.K12_TEACHER]: [
    { icon: Home, label: 'Home', id: 'home' },
    { icon: Bell, label: 'Announcements', id: 'announcements' },
    { icon: Layers, label: 'Modules', id: 'modules', active: true },
    { icon: FileText, label: 'Assignments', id: 'assignments', badge: '4' },
    { icon: ClipboardList, label: 'Grades', id: 'grades' },
    { icon: Users, label: 'People', id: 'people', active: false },
    { icon: TrendingUp, label: 'Progress', id: 'progress', active: true },
    { icon: MessageSquare, label: 'Discussions', id: 'discussions' },
  ],
  [ROLES.K12_STUDENT]: [
    { icon: Home, label: 'Home', id: 'home' },
    { icon: Bell, label: 'Announcements', id: 'announcements', badge: '1' },
    { icon: Layers, label: 'Modules', id: 'modules', active: true },
    { icon: CheckSquare, label: 'Assignments', id: 'assignments', badge: '1' },
    { icon: Star, label: 'Grades', id: 'grades' },
    { icon: MessageSquare, label: 'Discussions', id: 'discussions' },
  ],
};

const courseNameByRole = {
  [ROLES.HIGHER_ED_STUDENT]: { short: 'CS 401', full: 'AI Ethics & Society', term: 'Fall 2025' },
  [ROLES.HIGHER_ED_INSTRUCTOR]: { short: 'CS 401', full: 'AI Ethics & Society', term: 'Fall 2025' },
  [ROLES.K12_TEACHER]: { short: 'Gr 7 Sci', full: 'Grade 7 Science', term: 'Spring 2025' },
  [ROLES.K12_STUDENT]: { short: 'Sci 7', full: '7th Grade Science', term: 'Spring 2025' },
};

// Canvas logo SVG (panda-style C mark)
const CanvasLogo = () => (
  <div className="flex items-center justify-center w-10 h-10">
    <svg viewBox="0 0 40 40" width="28" height="28" fill="none">
      <circle cx="20" cy="20" r="18" fill="hsl(24 100% 45%)" />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central"
        fontSize="18" fontWeight="700" fill="white" fontFamily="Arial">
        C
      </text>
    </svg>
  </div>
);

export const LMSSidebar = ({ activeRole }) => {
  const [activeNav, setActiveNav] = useState(null);
  const [activeCourse, setActiveCourse] = useState(null);

  const globalItems = globalNavByRole[activeRole] || [];
  const courseItems = courseNavByRole[activeRole] || [];
  const courseName = courseNameByRole[activeRole] || {};
  const roleConfig = ROLE_CONFIG[activeRole];

  return (
    <>
      {/* === CANVAS GLOBAL NAV (far left icon rail) === */}
      <div className="canvas-global-nav">
        {/* Canvas logo top */}
        <div className="flex items-center justify-center w-full py-3 border-b border-white/10 mb-1">
          <CanvasLogo />
        </div>

        <TooltipProvider delayDuration={100}>
          {globalItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.active || activeNav === item.id;
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActiveNav(item.id)}
                    className={`canvas-global-nav-item ${isActive ? 'active' : ''}`}
                  >
                    <div className="relative">
                      <Icon size={20} />
                      {item.badge && (
                        <span
                          className="absolute -top-1.5 -right-1.5 text-white text-xs font-bold rounded-full flex items-center justify-center"
                          style={{
                            background: 'hsl(var(--canvas-brand))',
                            minWidth: '16px',
                            height: '16px',
                            fontSize: '9px',
                            padding: '0 3px',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span className="canvas-global-nav-label">{item.label}</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" className="text-xs font-medium">{item.label}</TooltipContent>
              </Tooltip>
            );
          })}
        </TooltipProvider>

        {/* Bottom: Help */}
        <div className="mt-auto border-t border-white/10 w-full">
          <TooltipProvider delayDuration={100}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="canvas-global-nav-item">
                  <HelpCircle size={20} />
                  <span className="canvas-global-nav-label">Help</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right" className="text-xs">Help</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* === CANVAS COURSE NAV (secondary sidebar) === */}
      <div className="canvas-course-nav">
        {/* Course header */}
        <div className="canvas-course-header">
          <div
            className="text-xs font-bold uppercase tracking-wide mb-1"
            style={{ color: 'hsl(var(--canvas-brand))' }}
          >
            {courseName.short}
          </div>
          <div className="text-sm font-semibold text-foreground leading-tight">{courseName.full}</div>
          <div className="text-xs text-muted-foreground mt-0.5">{courseName.term}</div>
        </div>

        {/* Course nav items */}
        <nav className="flex-1 py-2 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
          {courseItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.active || activeCourse === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveCourse(item.id)}
                className={`canvas-course-nav-item w-full ${isActive ? 'active' : ''}`}
              >
                <Icon size={15} className="flex-shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span
                    className="text-xs font-semibold rounded-full px-1.5 py-0.5"
                    style={{
                      background: 'hsl(var(--canvas-brand) / 0.12)',
                      color: 'hsl(var(--canvas-brand))',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom: user avatar */}
        <div className="px-3 py-3 border-t border-border">
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
              style={{ background: 'hsl(var(--canvas-brand))' }}
            >
              {roleConfig.user.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground truncate">{roleConfig.user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{roleConfig.shortLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
