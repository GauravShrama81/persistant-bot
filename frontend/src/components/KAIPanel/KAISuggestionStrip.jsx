import React from 'react';
import { ROLE_CONFIG } from '../../data/kaiData';
import { Lightbulb, CheckSquare, Target, AlertCircle, Activity, Copy, BookOpen, CheckCircle, HelpCircle } from 'lucide-react';

const iconMap = {
  Lightbulb, CheckSquare, Target, AlertCircle, Activity, Copy,
  BookOpen, CheckCircle, HelpCircle,
};

export const KAISuggestionStrip = ({ suggestions, activeRole, onSuggestionClick }) => {
  const roleConfig = ROLE_CONFIG[activeRole];

  return (
    <div className="px-3 py-3 border-b border-border/50">
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        <span className="text-xs font-semibold text-primary uppercase tracking-wider">KAI Suggests</span>
      </div>
      <div className="flex flex-col gap-1.5">
        {suggestions.map((s) => {
          const SIcon = iconMap[s.icon];
          return (
            <button
              key={s.id}
              onClick={() => onSuggestionClick(s)}
              className="suggestion-card text-left px-3 py-2.5 w-full group"
            >
              <div className="flex items-start gap-2">
                {SIcon && (
                  <span className="flex-shrink-0 mt-0.5">
                    <SIcon size={13} className="text-primary" />
                  </span>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-medium text-foreground leading-tight">{s.label}</span>
                    {s.nudge && (
                      <span className="nudge-badge">{s.nudgeText || 'Nudge'}</span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
