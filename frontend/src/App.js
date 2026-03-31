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
