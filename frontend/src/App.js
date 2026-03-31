import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import { useKAI } from './hooks/useKAI';
import { LMSLayout } from './components/LMS/LMSLayout';
import './App.css';

function KAIApp() {
  const kai = useKAI();

  const kaiProps = {
    isOpen: kai.isOpen,
    isExpanded: kai.isExpanded,
    activeRole: kai.activeRole,
    currentConversation: kai.currentConversation,
    currentRole: kai.currentRole,
    currentContext: kai.currentContext,
    currentSuggestions: kai.currentSuggestions,
    currentClusters: kai.currentClusters,
    currentQuickReplies: kai.currentQuickReplies,
    isTyping: kai.isTyping,
    inputValue: kai.inputValue,
    showThinking: kai.showThinking,
    messagesEndRef: kai.messagesEndRef,
    historyView: kai.historyView,
    setInputValue: kai.setInputValue,
    togglePanel: kai.togglePanel,
    closePanel: kai.closePanel,
    openPanel: kai.openPanel,
    switchRole: kai.switchRole,
    toggleThinking: kai.toggleThinking,
    sendMessage: kai.sendMessage,
    handleSuggestionClick: kai.handleSuggestionClick,
    handleSkillClick: kai.handleSkillClick,
    handleQuickReply: kai.handleQuickReply,
    handleActionClick: kai.handleActionClick,
    setHistoryView: kai.setHistoryView,
    clearConversation: kai.clearConversation,
  };

  return (
    <>
      <LMSLayout kaiProps={kaiProps} activeRole={kai.activeRole} />

      {/* FAB to reopen KAI if closed */}
      {!kai.isOpen && (
        <button
          onClick={kai.openPanel}
          className="fixed bottom-6 right-6 w-12 h-12 rounded-2xl shadow-kai flex items-center justify-center z-50 hover:opacity-90 transition-opacity animate-scale-in"
          style={{ background: 'var(--gradient-kai)' }}
          title="Open KAI"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </button>
      )}

      <Toaster richColors position="bottom-left" />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<KAIApp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
