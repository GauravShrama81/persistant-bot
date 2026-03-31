import React from 'react';
import { Lightbulb, CheckSquare, Target, AlertCircle, Activity, Copy, BookOpen, CheckCircle, HelpCircle } from 'lucide-react';

const iconMap = { Lightbulb, CheckSquare, Target, AlertCircle, Activity, Copy, BookOpen, CheckCircle, HelpCircle };

export const KAISuggestionStrip = ({ suggestions, activeRole, onSuggestionClick }) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="px-3 py-3" style={{ borderBottom: '1px solid hsl(var(--border))' }}>
      {/* Label */}
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Suggested</span>
      </div>

      {/* Suggestion list */}
      <div className="flex flex-col gap-1.5">
        {suggestions.map((s) => {
          const SIcon = iconMap[s.icon];
          return (
            <button
              key={s.id}
              onClick={() => onSuggestionClick(s)}
              className="kai-suggestion"
            >
              {SIcon && (
                <div className="w-6 h-6 rounded-md bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                  <SIcon size={12} className="text-primary" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-medium text-foreground leading-tight">{s.label}</span>
                  {s.nudge && (
                    <span className="nudge-badge">{s.nudgeText || 'Nudge'}</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
