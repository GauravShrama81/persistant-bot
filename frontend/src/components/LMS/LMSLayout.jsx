import React from 'react';
import { LMSSidebar } from './LMSSidebar';
import { LMSContent } from './LMSContent';
import { KAIPanel, KAIFloatingTrigger } from '../KAIPanel/KAIPanel';

export const LMSLayout = ({ kaiProps, activeRole }) => {
  const { isOpen, isExpanded, openPanel } = kaiProps;

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ background: 'hsl(0 0% 96%)' }}>
      {/* Canvas left sidebars (global nav + course nav) */}
      <LMSSidebar activeRole={activeRole} />

      {/* Main content area — pushed when KAI is open */}
      <div
        className="flex-1 flex flex-col min-w-0 overflow-hidden"
        style={{ transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)' }}
      >
        <LMSContent activeRole={activeRole} />
      </div>

      {/* KAI Panel — pushes content (flex sibling) */}
      <KAIPanel {...kaiProps} />

      {/* Floating blob trigger — shown when panel is closed or collapsed */}
      {(!isOpen || !isExpanded) && (
        <KAIFloatingTrigger onClick={openPanel} />
      )}
    </div>
  );
};
