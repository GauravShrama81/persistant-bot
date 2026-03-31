import React from 'react';
import { LMSSidebar } from './LMSSidebar';
import { LMSContent } from './LMSContent';
import { KAIPanel } from '../KAIPanel/KAIPanel';

export const LMSLayout = ({ kaiProps, activeRole }) => {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* LMS Left Sidebar */}
      <LMSSidebar activeRole={activeRole} />

      {/* LMS Main Content */}
      <LMSContent activeRole={activeRole} />

      {/* KAI Panel - Right Side */}
      <KAIPanel {...kaiProps} />
    </div>
  );
};
