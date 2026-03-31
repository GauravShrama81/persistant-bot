import React, { useState } from 'react';
import {
  LayoutDashboard, BookOpen, FileText, CheckSquare, BarChart2,
  Calendar, Users, Settings, Bell, ChevronDown, ChevronRight,
  GraduationCap, MessageSquare, Folder, Star, Award, Clock,
  TrendingUp, PlayCircle, Download, HelpCircle, Menu, X
} from 'lucide-react';
import { ROLE_CONFIG, ROLES } from '../../data/kaiData';

const navItemsByRole = {
  [ROLES.HIGHER_ED_STUDENT]: [
    { icon: LayoutDashboard, label: 'Dashboard', active: false },
    { icon: BookOpen, label: 'Courses', active: false,
      children: [
        { label: 'AI Ethics & Society', active: true },
        { label: 'Data Structures', active: false },
        { label: 'Intro to NLP', active: false },
      ]
    },
    { icon: FileText, label: 'Assignments', active: false, badge: '2' },
    { icon: CheckSquare, label: 'Grades', active: false },
    { icon: Calendar, label: 'Calendar', active: false },
    { icon: MessageSquare, label: 'Inbox', active: false, badge: '3' },
  ],
  [ROLES.HIGHER_ED_INSTRUCTOR]: [
    { icon: LayoutDashboard, label: 'Dashboard', active: false },
    { icon: BookOpen, label: 'Courses', active: true,
      children: [
        { label: 'AI Ethics & Society', active: true },
        { label: 'Machine Learning', active: false },
      ]
    },
    { icon: Users, label: 'Students', active: false },
    { icon: BarChart2, label: 'Gradebook', active: true },
    { icon: FileText, label: 'Assignments', active: false },
    { icon: MessageSquare, label: 'Inbox', active: false, badge: '5' },
    { icon: Calendar, label: 'Calendar', active: false },
  ],
  [ROLES.K12_TEACHER]: [
    { icon: LayoutDashboard, label: 'Dashboard', active: false },
    { icon: BookOpen, label: 'Classes', active: true,
      children: [
        { label: 'Grade 7 Science', active: true },
        { label: 'Grade 7 Homeroom', active: false },
      ]
    },
    { icon: Users, label: 'Students', active: false },
    { icon: BarChart2, label: 'Progress', active: false },
    { icon: CheckSquare, label: 'Assignments', active: false, badge: '4' },
    { icon: MessageSquare, label: 'Messages', active: false, badge: '2' },
    { icon: Calendar, label: 'Schedule', active: false },
  ],
  [ROLES.K12_STUDENT]: [
    { icon: LayoutDashboard, label: 'Home', active: false },
    { icon: BookOpen, label: 'My Classes', active: true,
      children: [
        { label: '7th Grade Science', active: true },
        { label: 'Math', active: false },
        { label: 'English', active: false },
      ]
    },
    { icon: FileText, label: 'Assignments', active: false, badge: '1' },
    { icon: Star, label: 'Grades', active: false },
    { icon: Calendar, label: 'Calendar', active: false },
    { icon: MessageSquare, label: 'Messages', active: false },
  ],
};

export const LMSSidebar = ({ activeRole }) => {
  const [expanded, setExpanded] = useState({ 1: true, 3: true });
  const navItems = navItemsByRole[activeRole] || navItemsByRole[ROLES.HIGHER_ED_STUDENT];
  const roleConfig = ROLE_CONFIG[activeRole];

  return (
    <div className="lms-sidebar w-52 flex-shrink-0 flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-white/8">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'var(--gradient-kai)' }}
          >
            <GraduationCap size={16} className="text-primary-foreground" />
          </div>
          <div>
            <span className="text-sm font-bold text-white font-heading">Kadal LMS</span>
            <div className="flex items-center gap-1 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs" style={{ color: 'hsl(215 15% 60%)' }}>Live</span>
            </div>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="px-3 py-3 border-b border-white/8">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground flex-shrink-0"
            style={{ background: 'var(--gradient-kai)' }}
          >
            {roleConfig.user.avatar}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{roleConfig.user.name}</p>
            <p className="text-xs truncate" style={{ color: 'hsl(215 15% 55%)' }}>{roleConfig.shortLabel}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const hasChildren = item.children && item.children.length > 0;
          const isExpanded = expanded[idx];

          return (
            <div key={idx}>
              <button
                onClick={() => hasChildren && setExpanded(prev => ({ ...prev, [idx]: !prev[idx] }))}
                className={`lms-nav-item w-full justify-between ${
                  item.active ? 'active' : ''
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={15} />
                  <span>{item.label}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                      style={{ background: 'hsl(185 55% 40%)', color: 'white', minWidth: '18px', textAlign: 'center' }}
                    >
                      {item.badge}
                    </span>
                  )}
                  {hasChildren && (
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  )}
                </div>
              </button>

              {hasChildren && isExpanded && (
                <div className="ml-4 mt-0.5 mb-1">
                  {item.children.map((child, cIdx) => (
                    <button
                      key={cIdx}
                      className={`lms-nav-item w-full text-xs py-1.5 ${
                        child.active ? 'active' : ''
                      }`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-current opacity-60 flex-shrink-0" />
                      <span className="truncate">{child.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-3 border-t border-white/8">
        <button className="lms-nav-item w-full">
          <Settings size={14} />
          <span className="text-xs">Settings</span>
        </button>
        <button className="lms-nav-item w-full">
          <HelpCircle size={14} />
          <span className="text-xs">Help & Support</span>
        </button>
      </div>
    </div>
  );
};
