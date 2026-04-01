import React, { useState, useRef, useEffect } from 'react';
import { KAISuggestionStrip } from './KAISuggestionStrip';
import { KAIChatSurface } from './KAIChatSurface';
import { ROLE_CONFIG, ROLES, SKILL_CLUSTERS, MOCK_CONVERSATIONS } from '../../data/kaiData';
import {
  Sparkles, X, MessageCircle, Grid3X3,
  ChevronDown, Check, GraduationCap, BookOpen, Users, Star,
  RotateCcw, ChevronRight, Lightbulb, CreditCard, CheckSquare,
  Target, BarChart2, Mail, Zap, Copy, Activity, AlertTriangle,
  CheckCircle, Search, Map, Clock, Network, Image, Layout,
  MessageSquare, Table, ClipboardList, GitBranch, AlertCircle,
  Radar, TrendingUp, HelpCircle, FileText, Layers, PenTool,
  ClipboardCheck,
} from 'lucide-react';

const ROLE_ORDER = [
  ROLES.HIGHER_ED_STUDENT,
  ROLES.HIGHER_ED_INSTRUCTOR,
  ROLES.K12_TEACHER,
  ROLES.K12_STUDENT,
];

const roleIcons = {
  [ROLES.HIGHER_ED_STUDENT]: GraduationCap,
  [ROLES.HIGHER_ED_INSTRUCTOR]: BookOpen,
  [ROLES.K12_TEACHER]: Users,
  [ROLES.K12_STUDENT]: Star,
};

const roleColors = {
  [ROLES.HIGHER_ED_STUDENT]: 'hsl(262 68% 40%)',
  [ROLES.HIGHER_ED_INSTRUCTOR]: 'hsl(262 60% 54%)',
  [ROLES.K12_TEACHER]: 'hsl(176 100% 36%)',
  [ROLES.K12_STUDENT]: 'hsl(30 85% 55%)',
};

const skillIconMap = {
  Lightbulb, CreditCard, CheckSquare, Target, BarChart2, Mail, Zap,
  Users, Copy, Activity, AlertTriangle, CheckCircle, Search, Map, Clock,
  Network, Image, Layout, MessageSquare, Table, ClipboardList, GitBranch,
  AlertCircle, Radar, TrendingUp, HelpCircle, FileText, BookOpen,
  MessageCircle: MessageSquare,
};

const clusterIconMap = {
  BookOpen, BarChart2, AlertCircle, Layers, ClipboardCheck,
  Lightbulb, FileText, TrendingUp, Sparkles, PenTool: Lightbulb,
};

/* ── Role Dropdown ────────────────────────────────────── */
const RoleDropdown = ({ activeRole, onSwitch }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = ROLE_CONFIG[activeRole];
  const CurrentIcon = roleIcons[activeRole];

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div ref={ref} className="relative flex-1 min-w-0">
      <button onClick={() => setOpen(o => !o)} className="kai-role-trigger w-full">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: roleColors[activeRole] }}>
          <CurrentIcon size={14} className="text-white" />
        </div>
        <div className="flex-1 min-w-0 text-left">
          <div className="text-xs font-semibold text-foreground truncate leading-tight">{current.user.name}</div>
          <div className="text-xs text-muted-foreground truncate leading-tight">{current.label}</div>
        </div>
        <ChevronDown size={13} className={`text-muted-foreground flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute left-0 top-full mt-1 w-64 bg-white rounded-xl border border-border z-50 overflow-hidden animate-scale-in"
          style={{ boxShadow: '0 8px 32px hsl(240 20% 13% / 0.14)' }}
        >
          <div className="p-2">
            <p className="text-xs font-semibold text-muted-foreground px-2 py-1.5 uppercase tracking-wider">Switch Role</p>
            {ROLE_ORDER.map((role) => {
              const config = ROLE_CONFIG[role];
              const RIcon = roleIcons[role];
              const isActive = role === activeRole;
              return (
                <button
                  key={role}
                  onClick={() => { onSwitch(role); setOpen(false); }}
                  className="flex items-center gap-3 w-full px-2 py-2.5 rounded-lg hover:bg-muted transition-colors text-left"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: roleColors[role] }}>
                    <RIcon size={15} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{config.user.name}</p>
                    <p className="text-xs text-muted-foreground">{config.label}</p>
                  </div>
                  {isActive && <Check size={14} className="text-primary flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/* ── Main KAI Panel ────────────────────────────────────── */
export const KAIPanel = ({
  isExpanded, isOpen,
  activeRole, currentConversation, currentRole, currentContext,
  currentSuggestions, currentClusters, currentQuickReplies,
  isTyping, inputValue, showThinking, messagesEndRef,
  setInputValue, togglePanel, closePanel, switchRole,
  toggleThinking, sendMessage, handleSuggestionClick,
  handleSkillClick, handleActionClick, clearConversation,
  setHistoryView,
}) => {
  const [activeSection, setActiveSection] = useState('chat');
  const [expandedCluster, setExpandedCluster] = useState(null);
  const welcomeMessage = MOCK_CONVERSATIONS[activeRole]?.welcomeMessage;

  const handleSkillAndChat = (skill) => {
    handleSkillClick(skill);
    setActiveSection('chat');
  };

  if (!isOpen) return null;

  return (
    <div
      className="kai-panel"
      style={{
        width:    isExpanded ? '370px' : '0px',
        minWidth: isExpanded ? '370px' : '0px',
        transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1), min-width 0.3s cubic-bezier(0.4,0,0.2,1)',
        overflow: 'hidden',
      }}
    >
      {isExpanded && (
        <div className="kai-inner" style={{ width: '370px' }}>

          {/* ── HEADER: Role Dropdown ── */}
          <div className="kai-role-header">
            <RoleDropdown activeRole={activeRole} onSwitch={switchRole} />
            <div className="flex items-center gap-0.5 ml-2 flex-shrink-0">
              <button onClick={clearConversation} title="New chat"
                className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors">
                <RotateCcw size={13} />
              </button>
              <button onClick={togglePanel} title="Collapse"
                className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors">
                <ChevronRight size={14} />
              </button>
              <button onClick={closePanel} title="Close"
                className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors">
                <X size={14} />
              </button>
            </div>
          </div>

          {/* ── KAI identity strip ── */}
          <div
            className="flex items-center gap-2 px-3 py-1.5 flex-shrink-0"
            style={{
              background: 'hsl(262 30% 97%)',
              borderBottom: '1px solid hsl(262 25% 91%)'
            }}
          >
            <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--gradient-kai)' }}>
              <Sparkles size={10} className="text-white" />
            </div>
            <span className="text-xs font-bold" style={{ color: 'hsl(var(--primary))' }}>KAI</span>
            <span className="text-xs text-muted-foreground">— Kadal AI Assistant</span>
            <span className="ml-auto text-xs px-1.5 py-0.5 rounded-full font-semibold"
              style={{ background: 'hsl(var(--primary) / 0.1)', color: 'hsl(var(--primary))' }}
            >Beta</span>
          </div>

          {/* ── Section Tabs ── */}
          <div className="flex border-b border-border flex-shrink-0">
            <button className={`kai-tab ${activeSection === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveSection('chat')}>
              <MessageCircle size={12} /> Chat
            </button>
            <button className={`kai-tab ${activeSection === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveSection('skills')}>
              <Grid3X3 size={12} /> Skills
            </button>
          </div>

          {/* ══ SKILLS PANEL ══ */}
          {activeSection === 'skills' && (
            <div className="flex-1 kai-scroll">
              <div className="py-2">
                {currentClusters.map((cluster, cIdx) => {
                  const isClusterOpen = expandedCluster === cIdx;
                  const ClusterIcon = clusterIconMap[cluster.icon] || Lightbulb;
                  return (
                    <div key={cluster.id}>
                      <button
                        onClick={() => setExpandedCluster(isClusterOpen ? null : cIdx)}
                        className="flex items-center gap-2.5 w-full px-3 py-2.5 hover:bg-muted/60 transition-colors text-left"
                      >
                        <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0"
                          style={{ background: isClusterOpen ? 'var(--gradient-kai)' : 'hsl(var(--muted))' }}>
                          <ClusterIcon size={11} className={isClusterOpen ? 'text-white' : 'text-muted-foreground'} />
                        </div>
                        <span className="flex-1 text-xs font-semibold text-foreground">{cluster.label}</span>
                        <ChevronDown size={12} className={`text-muted-foreground transition-transform duration-200 ${isClusterOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {isClusterOpen && (
                        <div className="pb-1 animate-scale-in">
                          {cluster.skills.map((skill) => {
                            const SkillIcon = skillIconMap[skill.icon] || Lightbulb;
                            return (
                              <button key={skill.id} onClick={() => handleSkillAndChat(skill)}
                                className="kai-skill-row w-full group">
                                <div className="kai-skill-icon">
                                  <SkillIcon size={13} className="text-muted-foreground group-hover:text-primary transition-colors" />
                                </div>
                                <div className="flex-1 min-w-0 text-left">
                                  <p className="text-xs font-semibold text-foreground leading-tight">{skill.label}</p>
                                  <p className="text-xs text-muted-foreground leading-tight mt-0.5 truncate">{skill.desc}</p>
                                </div>
                                <ChevronRight size={12} className="text-muted-foreground/40 group-hover:text-muted-foreground flex-shrink-0" />
                              </button>
                            );
                          })}
                        </div>
                      )}
                      <div className="mx-3 border-b border-border/50" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ══ CHAT PANEL ══ */}
          {activeSection === 'chat' && (
            <>
              {/* Suggestions only when no messages yet */}
              {currentConversation.length === 0 && (
                <KAISuggestionStrip
                  suggestions={currentSuggestions}
                  activeRole={activeRole}
                  onSuggestionClick={handleSuggestionClick}
                />
              )}

              {/* Chat surface (includes input + voice now) */}
              <div className="flex-1 overflow-hidden flex flex-col min-h-0">
                <KAIChatSurface
                  messages={currentConversation}
                  isTyping={isTyping}
                  activeRole={activeRole}
                  showThinking={showThinking}
                  onToggleThinking={toggleThinking}
                  onActionClick={handleActionClick}
                  onQuickReply={(r) => sendMessage(r)}
                  welcomeMessage={welcomeMessage}
                  messagesEndRef={messagesEndRef}
                  /* Input props */
                  inputValue={inputValue}
                  setInputValue={setInputValue}
                  sendMessage={sendMessage}
                  context={currentContext}
                />
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

/* ── Floating blob ────────────────────────────────── */
export const KAIFloatingTrigger = ({ onClick }) => (
  <button onClick={onClick} className="kai-float-trigger" title="Open KAI" aria-label="Open KAI Assistant">
    <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
      style={{ background: 'hsl(262 55% 55% / 0.3)' }}>
      <Sparkles size={11} className="text-white" />
    </div>
    <span className="text-sm font-bold tracking-tight">KAI</span>
  </button>
);
