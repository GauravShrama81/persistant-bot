import React from 'react';
import { ROLE_CONFIG } from '../../data/kaiData';
import { MapPin, Clock, TrendingUp } from 'lucide-react';

export const KAIContextBar = ({ activeRole, context }) => {
  const roleConfig = ROLE_CONFIG[activeRole];

  if (!context) return null;

  return (
    <div className="context-bar px-4 py-2.5">
      <div className="flex items-center gap-1.5 mb-1">
        <MapPin size={11} className="text-primary flex-shrink-0" />
        <div className="flex items-center gap-1 flex-wrap">
          {context.breadcrumb.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <span className="text-xs text-muted-foreground">{crumb}</span>
              {idx < context.breadcrumb.length - 1 && (
                <span className="text-xs text-muted-foreground/50">/</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-1.5">
        {context.progress !== undefined && (
          <div className="flex items-center gap-1.5 flex-1">
            <TrendingUp size={10} className="text-primary flex-shrink-0" />
            <div className="kai-progress h-1.5 flex-1">
              <div
                className="kai-progress-fill h-full"
                style={{ width: `${context.progress}%` }}
              />
            </div>
            <span className="text-xs font-medium text-primary">{context.progress}%</span>
          </div>
        )}

        {context.assignment && (
          <div className="flex items-center gap-1">
            <Clock size={10} className="text-warning flex-shrink-0" />
            <span className="text-xs text-muted-foreground truncate max-w-36">{context.assignment}</span>
          </div>
        )}

        {context.atRiskCount !== undefined && (
          <div className="flex items-center gap-1">
            <span className="text-xs font-semibold" style={{ color: 'hsl(0 65% 50%)' }}>
              {context.atRiskCount} at-risk
            </span>
          </div>
        )}

        {context.attentionCount !== undefined && (
          <div className="flex items-center gap-1">
            <span className="text-xs font-semibold" style={{ color: 'hsl(38 80% 45%)' }}>
              {context.attentionCount} need attention
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
