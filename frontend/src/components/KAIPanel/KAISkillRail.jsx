import React from 'react';
import { ROLES, ROLE_CONFIG } from '../../data/kaiData';
import { Badge } from '../ui/badge';
import { Tooltip } from '../ui/tooltip';
import { TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import {
  GraduationCap, BookOpen, Users, Star, ChevronRight, ChevronLeft,
  Sparkles, PlusCircle, Settings, History
} from 'lucide-react';

const roleIcons = {
  [ROLES.HIGHER_ED_STUDENT]: GraduationCap,
  [ROLES.HIGHER_ED_INSTRUCTOR]: BookOpen,
  [ROLES.K12_TEACHER]: Users,
  [ROLES.K12_STUDENT]: Star,
};

const roleBadgeStyles = {
  [ROLES.HIGHER_ED_STUDENT]: 'bg-blue-100 text-blue-700 border-blue-200',
  [ROLES.HIGHER_ED_INSTRUCTOR]: 'bg-purple-100 text-purple-700 border-purple-200',
  [ROLES.K12_TEACHER]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  [ROLES.K12_STUDENT]: 'bg-orange-100 text-orange-700 border-orange-200',
};

export const KAISkillRail = ({ activeRole, onSwitchRole, onToggle, isExpanded, onHistory }) => {
  return (
    <div className="kai-skill-rail flex flex-col items-center py-3 gap-1.5 w-12 flex-shrink-0">
      {/* KAI logo / toggle */}
      <button
        onClick={onToggle}
        className="flex items-center justify-center w-9 h-9 rounded-xl mb-2 hover:opacity-90 transition-opacity"
        style={{ background: 'var(--gradient-kai)' }}
        title={isExpanded ? 'Collapse KAI' : 'Expand KAI'}
      >
        <Sparkles size={16} className="text-primary-foreground" />
      </button>

      {/* Role switchers */}
      <TooltipProvider delayDuration={200}>
        {Object.values(ROLES).map((role) => {
          const RoleIcon = roleIcons[role];
          const config = ROLE_CONFIG[role];
          const isActive = activeRole === role;

          return (
            <Tooltip key={role}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => onSwitchRole(role)}
                  className={`skill-cluster-btn ${
                    isActive ? 'active' : ''
                  }`}
                  aria-label={config.label}
                >
                  <RoleIcon size={17} />
                  {isActive && (
                    <span className="absolute -left-0.5 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-primary" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent side="left" className="text-xs">
                <p className="font-medium">{config.label}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </TooltipProvider>

      <div className="flex-1" />

      {/* History button */}
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={onHistory}
              className="kai-icon-btn"
            >
              <History size={15} />
            </button>
          </TooltipTrigger>
          <TooltipContent side="left" className="text-xs">Conversation history</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};
