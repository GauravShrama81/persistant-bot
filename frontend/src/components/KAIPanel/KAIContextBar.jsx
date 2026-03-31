import React from 'react';
import { MapPin, Clock, TrendingUp } from 'lucide-react';

export const KAIContextBar = ({ activeRole, context }) => {
  if (!context) return null;

  return (
    <div
      className="px-3 py-2 flex-shrink-0"
      style={{
        background: 'hsl(0 0% 98%)',
        borderBottom: '1px solid hsl(var(--border))'
      }}
    >
      {/* Breadcrumb path */}
      <div className="flex items-center gap-1 flex-wrap mb-1">
        <MapPin size={10} className="text-primary flex-shrink-0" />
        {context.breadcrumb.map((crumb, idx) => (
          <React.Fragment key={idx}>
            <span className="text-xs text-muted-foreground">{crumb}</span>
            {idx < context.breadcrumb.length - 1 && (
              <span className="text-xs text-muted-foreground/40">/</span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Progress or stats row */}
      <div className="flex items-center gap-3">
        {context.progress !== undefined && (
          <div className="flex items-center gap-1.5 flex-1">
            <TrendingUp size={9} className="text-primary flex-shrink-0" />
            <div className="kai-progress h-1 flex-1">
              <div className="kai-progress-fill h-full" style={{ width: `${context.progress}%` }} />
            </div>
            <span className="text-xs font-semibold" style={{ color: 'hsl(var(--primary))' }}>
              {context.progress}%
            </span>
          </div>
        )}
        {context.assignment && (
          <div className="flex items-center gap-1">
            <Clock size={9} className="text-warning flex-shrink-0" />
            <span className="text-xs text-muted-foreground truncate max-w-40">{context.assignment}</span>
          </div>
        )}
        {context.atRiskCount !== undefined && (
          <span className="text-xs font-semibold" style={{ color: 'hsl(0 65% 50%)' }}>
            {context.atRiskCount} at-risk
          </span>
        )}
        {context.attentionCount !== undefined && (
          <span className="text-xs font-semibold" style={{ color: 'hsl(38 80% 45%)' }}>
            {context.attentionCount} need attention
          </span>
        )}
      </div>
    </div>
  );
};
