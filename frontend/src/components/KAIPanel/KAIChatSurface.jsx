import React, { useState, useRef, useEffect } from 'react';
import { KAIArtifactCard } from './KAIArtifactCard';
import { ROLE_CONFIG, ROLES } from '../../data/kaiData';
import {
  Sparkles, Brain, Eye, EyeOff, ExternalLink,
  CreditCard, CheckSquare, BarChart2, Mail, Zap,
  Users, Copy, Activity, AlertTriangle, Lightbulb,
  CheckCircle, Search, Target,
} from 'lucide-react';

const iconMap = {
  BookOpen: require('lucide-react').BookOpen,
  CreditCard, CheckSquare, Target, BarChart2, Mail, Zap, Users,
  Copy, Activity, AlertTriangle, Lightbulb, CheckCircle, Search,
};

// Bold formatter
const FormatText = ({ text }) => {
  if (!text) return null;
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1
          ? <strong key={i} className="font-semibold text-foreground">{part}</strong>
          : <span key={i}>{part}</span>
      )}
    </>
  );
};

const TypingIndicator = () => (
  <div className="flex items-end gap-2 mb-3 animate-fade-in-up">
    <div
      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ background: 'var(--gradient-kai)' }}
    >
      <Sparkles size={11} className="text-white" />
    </div>
    <div className="kai-msg-ai">
      <div className="flex items-center gap-1 py-0.5">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </div>
  </div>
);

export const KAIChatSurface = ({
  messages, isTyping, activeRole, showThinking,
  onToggleThinking, onActionClick, quickReplies,
  onQuickReply, welcomeMessage, messagesEndRef,
}) => {
  const isEmpty = !messages || messages.length === 0;
  const roleConfig = ROLE_CONFIG[activeRole];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 kai-scroll px-3 py-3">
        {isEmpty ? (
          /* Empty welcome state */
          <div className="flex flex-col items-center justify-center h-full text-center px-4 py-8">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{ background: 'var(--gradient-kai)' }}
            >
              <Sparkles size={18} className="text-white" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-52">
              <FormatText text={welcomeMessage || 'How can I help you today?'} />
            </p>
          </div>
        ) : (
          <>
            {/* Welcome bubble */}
            <div className="flex items-end gap-2 mb-3">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5"
                style={{ background: 'var(--gradient-kai)' }}
              >
                <Sparkles size={10} className="text-white" />
              </div>
              <div className="kai-msg-ai">
                <FormatText text={welcomeMessage} />
              </div>
            </div>

            {/* Messages */}
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex mb-3 animate-fade-in-up ${
                    isUser ? 'justify-end' : 'items-end gap-2'
                  }`}
                >
                  {!isUser && (
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5"
                      style={{ background: 'var(--gradient-kai)' }}
                    >
                      <Sparkles size={10} className="text-white" />
                    </div>
                  )}

                  <div className={`flex flex-col gap-1.5 ${
                    isUser ? 'items-end' : 'items-start'
                  } max-w-[85%]`}>

                    {/* Thinking toggle */}
                    {!isUser && msg.thinking && (
                      <button
                        onClick={() => onToggleThinking(msg.id)}
                        className="flex items-center gap-1 text-xs text-muted-foreground/70 hover:text-muted-foreground transition-colors"
                      >
                        <Brain size={10} />
                        <span>{showThinking ? 'Hide' : 'Show'} thinking</span>
                      </button>
                    )}

                    {showThinking && msg.thinking && (
                      <div className="thinking-block w-full animate-scale-in">
                        <pre className="text-xs whitespace-pre-wrap leading-relaxed">{msg.thinking.content}</pre>
                      </div>
                    )}

                    {/* Bubble */}
                    {isUser ? (
                      <div className="kai-msg-user">{msg.content}</div>
                    ) : (
                      <div className="kai-msg-ai">
                        <FormatText text={msg.content} />
                      </div>
                    )}

                    {/* Artifacts */}
                    {!isUser && msg.artifacts && msg.artifacts.map((artifact, i) => (
                      <div key={i} className="w-full animate-scale-in">
                        <KAIArtifactCard artifact={artifact} />
                      </div>
                    ))}

                    {/* Sources */}
                    {!isUser && msg.sources && msg.sources.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {msg.sources.map((src, i) => (
                          <div key={i} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted border border-border">
                            <ExternalLink size={9} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{src.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    {!isUser && msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.actions.map((action, i) => {
                          const ActionIcon = iconMap[action.icon];
                          return (
                            <button
                              key={i}
                              onClick={() => onActionClick(action)}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium transition-all hover:-translate-y-0.5"
                              style={{
                                borderColor: 'hsl(var(--primary) / 0.3)',
                                background: 'hsl(var(--primary) / 0.05)',
                                color: 'hsl(var(--primary))'
                              }}
                            >
                              {ActionIcon && <ActionIcon size={10} />}
                              {action.label}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <span className="text-xs text-muted-foreground/50 px-1">{msg.timestamp}</span>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick replies */}
      {quickReplies && quickReplies.length > 0 && !isTyping && (
        <div className="px-3 pb-1.5">
          <div className="flex gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {quickReplies.slice(0, 4).map((r, i) => (
              <button
                key={i}
                onClick={() => onQuickReply(r)}
                className="flex-shrink-0 text-xs px-2.5 py-1.5 rounded-full border whitespace-nowrap transition-all hover:-translate-y-0.5"
                style={{
                  borderColor: 'hsl(var(--primary) / 0.25)',
                  background: 'hsl(var(--primary) / 0.04)',
                  color: 'hsl(var(--primary))'
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
