import React, { useState } from 'react';
import { KAIContextBar } from './KAIContextBar';
import { KAISkillRail } from './KAISkillRail';
import { KAISuggestionStrip } from './KAISuggestionStrip';
import { KAIChatSurface } from './KAIChatSurface';
import { ROLE_CONFIG, SKILL_CLUSTERS, MOCK_CONVERSATIONS } from '../../data/kaiData';
import { Badge } from '../ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import {
  X, Minimize2, Maximize2, ChevronRight, ChevronLeft,
  Send, Plus, Paperclip, Sparkles, Grid3X3, MessageCircle,
  BookOpen, Zap, BarChart2, Layers, ClipboardCheck, PenTool,
  AlertCircle, TrendingUp, Target, CheckSquare, CreditCard,
  Lightbulb, FileText, Search, Map, Clock, Network, Image,
  Layout, MessageSquare, Table, ClipboardList, GitBranch, Activity,
  AlertTriangle, Mail, Users, Copy, CheckCircle, HelpCircle, Radar,
  RotateCcw, Trash2,
} from 'lucide-react';

const clusterIconMap = {
  BookOpen, BarChart2, PenTool, AlertCircle, Layers, ClipboardCheck,
  Lightbulb, FileText, TrendingUp, Sparkles, Grid3X3,
  Zap, Target, CheckSquare, CreditCard, Search, Map, Clock, Network,
  Image, Layout, MessageSquare, Table, ClipboardList, GitBranch,
  Activity, AlertTriangle, Mail, Users, Copy, CheckCircle, HelpCircle,
  Radar, MessageCircle,
};

const skillIconMap = {
  Lightbulb, MessageCircle, Network, CreditCard, CheckSquare, Image, Layout,
  Target, CheckCircle, Search, Activity, Map, Clock, BarChart2, AlertTriangle,
  ClipboardList, MessageSquare, Table, Mail, Radar, Zap, Users, Copy,
  GitBranch, BookOpen, HelpCircle, Sparkles, FileText,
};

export const KAIPanel = ({
  isExpanded, isOpen,
  activeRole, currentConversation, currentRole, currentContext,
  currentSuggestions, currentClusters, currentQuickReplies,
  isTyping, inputValue, showThinking, messagesEndRef,
  setInputValue, togglePanel, closePanel, switchRole,
  toggleThinking, sendMessage, handleSuggestionClick,
  handleSkillClick, handleQuickReply, handleActionClick,
  setHistoryView, historyView, clearConversation,
}) => {
  const [activeSection, setActiveSection] = useState('chat'); // 'chat' | 'skills'
  const [activeClusterIdx, setActiveClusterIdx] = useState(null);
  const welcomeMessage = MOCK_CONVERSATIONS[activeRole]?.welcomeMessage;
  const roleConfig = ROLE_CONFIG[activeRole];

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  const toggleCluster = (idx) => {
    setActiveClusterIdx(prev => (prev === idx ? null : idx));
    setActiveSection('skills');
  };

  const backToChat = () => {
    setActiveSection('chat');
    setActiveClusterIdx(null);
  };

  // Panel widths
  const expandedWidth = 380;
  const collapsedWidth = 48;

  if (!isOpen) return null;

  return (
    <div
      className="flex h-full flex-shrink-0 transition-all duration-300"
      style={{ width: isExpanded ? `${expandedWidth}px` : `${collapsedWidth}px` }}
    >
      {/* === MAIN PANEL === */}
      {isExpanded && (
        <div className="flex-1 flex flex-col kai-panel overflow-hidden" style={{ minWidth: 0 }}>
          {/* HEADER */}
          <div className="kai-header px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary-foreground/15">
                <Sparkles size={14} className="text-primary-foreground" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-primary-foreground font-heading">KAI</span>
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                    style={{ background: 'hsl(0 0% 100% / 0.15)', color: 'hsl(0 0% 100% / 0.9)' }}
                  >
                    Beta
                  </span>
                </div>
                <span className="text-xs text-primary-foreground/65">Kadal AI Assistant</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {/* Role badge */}
              <span
                className="text-xs px-2 py-0.5 rounded-full font-medium mr-1"
                style={{ background: 'hsl(0 0% 100% / 0.15)', color: 'hsl(0 0% 100%)' }}
              >
                {roleConfig.shortLabel}
              </span>
              <button
                onClick={clearConversation}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-primary-foreground/10 transition-colors"
                title="New conversation"
              >
                <RotateCcw size={13} className="text-primary-foreground" />
              </button>
              <button
                onClick={togglePanel}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-primary-foreground/10 transition-colors"
                title="Minimize"
              >
                <ChevronRight size={14} className="text-primary-foreground" />
              </button>
              <button
                onClick={closePanel}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-primary-foreground/10 transition-colors"
                title="Close"
              >
                <X size={14} className="text-primary-foreground" />
              </button>
            </div>
          </div>

          {/* CONTEXT BAR */}
          <KAIContextBar activeRole={activeRole} context={currentContext} />

          {/* SECTION TABS */}
          <div className="flex border-b border-border/60 flex-shrink-0">
            <button
              onClick={backToChat}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium transition-colors ${
                activeSection === 'chat'
                  ? 'text-primary border-b-2 border-primary -mb-px bg-primary/3'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <MessageCircle size={12} />
              Chat
            </button>
            <button
              onClick={() => setActiveSection('skills')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium transition-colors ${
                activeSection === 'skills'
                  ? 'text-primary border-b-2 border-primary -mb-px bg-primary/3'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Grid3X3 size={12} />
              Skills
            </button>
          </div>

          {/* === SKILLS PANEL === */}
          {activeSection === 'skills' && (
            <div className="flex-1 overflow-y-auto kai-scroll">
              <div className="px-3 pt-3 pb-2">
                <p className="text-xs text-muted-foreground mb-3">
                  AI-powered skills for {roleConfig.label.toLowerCase()}s
                </p>
                {currentClusters.map((cluster, cIdx) => {
                  const ClusterIcon = clusterIconMap[cluster.icon];
                  const isOpen = activeClusterIdx === cIdx;
                  return (
                    <div key={cluster.id} className="mb-2">
                      <button
                        onClick={() => toggleCluster(cIdx)}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border transition-all duration-200 hover:bg-muted/60"
                        style={{
                          background: isOpen ? 'hsl(var(--primary) / 0.07)' : 'hsl(var(--card))',
                          borderColor: isOpen ? 'hsl(var(--primary) / 0.25)' : 'hsl(var(--border))'
                        }}
                      >
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{
                            background: isOpen ? 'var(--gradient-kai)' : 'hsl(var(--muted))',
                          }}
                        >
                          {ClusterIcon && (
                            <ClusterIcon
                              size={14}
                              className={isOpen ? 'text-primary-foreground' : 'text-muted-foreground'}
                            />
                          )}
                        </div>
                        <span className="flex-1 text-left text-sm font-medium text-foreground">{cluster.label}</span>
                        <ChevronRight
                          size={14}
                          className={`text-muted-foreground transition-transform duration-200 ${
                            isOpen ? 'rotate-90' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="mt-1 ml-3 flex flex-col gap-1 animate-scale-in">
                          {cluster.skills.map((skill) => {
                            const SkillIcon = skillIconMap[skill.icon];
                            return (
                              <button
                                key={skill.id}
                                onClick={() => { handleSkillClick(skill); backToChat(); }}
                                className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg border border-border/60 bg-card hover:bg-muted/50 hover:border-primary/25 transition-all duration-150 text-left group"
                              >
                                <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 bg-muted group-hover:bg-primary/10 transition-colors">
                                  {SkillIcon && <SkillIcon size={12} className="text-muted-foreground group-hover:text-primary transition-colors" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-semibold text-foreground leading-tight">{skill.label}</p>
                                  <p className="text-xs text-muted-foreground leading-tight mt-0.5">{skill.desc}</p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* === CHAT PANEL === */}
          {activeSection === 'chat' && (
            <>
              {/* Suggestion strip - only when no messages */}
              {currentConversation.length === 0 && (
                <KAISuggestionStrip
                  suggestions={currentSuggestions}
                  activeRole={activeRole}
                  onSuggestionClick={handleSuggestionClick}
                />
              )}

              {/* Chat surface */}
              <div className="flex-1 overflow-hidden flex flex-col">
                <KAIChatSurface
                  messages={currentConversation}
                  isTyping={isTyping}
                  activeRole={activeRole}
                  showThinking={showThinking}
                  onToggleThinking={toggleThinking}
                  onActionClick={handleActionClick}
                  quickReplies={currentConversation.length > 0 ? currentQuickReplies : []}
                  onQuickReply={handleQuickReply}
                  welcomeMessage={welcomeMessage}
                  messagesEndRef={messagesEndRef}
                />
              </div>

              {/* Input area */}
              <div className="px-3 py-3 border-t border-border/60 flex-shrink-0">
                <div
                  className="flex items-end gap-2 rounded-2xl border px-3 py-2"
                  style={{ borderColor: 'hsl(var(--border))', background: 'hsl(var(--card))' }}
                >
                  <textarea
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={`Ask KAI...`}
                    rows={1}
                    className="flex-1 text-sm text-foreground bg-transparent resize-none outline-none placeholder:text-muted-foreground leading-relaxed py-0.5"
                    style={{ maxHeight: '96px', minHeight: '20px' }}
                    onInput={e => {
                      e.target.style.height = 'auto';
                      e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px';
                    }}
                  />
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button className="kai-icon-btn" title="Attach">
                      <Plus size={14} />
                    </button>
                    <button
                      onClick={() => sendMessage(inputValue)}
                      disabled={!inputValue.trim()}
                      className="flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
                      style={{ background: 'var(--gradient-kai)' }}
                    >
                      <Send size={13} className="text-primary-foreground" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-1.5 px-1">
                  <span className="text-xs text-muted-foreground/60">Shift+Enter for new line</span>
                  <span className="text-xs text-muted-foreground/60">Grounded in your course content</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* === SKILL RAIL (always visible when open) === */}
      <KAISkillRail
        activeRole={activeRole}
        onSwitchRole={switchRole}
        onToggle={togglePanel}
        isExpanded={isExpanded}
        onHistory={() => setHistoryView(true)}
      />
    </div>
  );
};
