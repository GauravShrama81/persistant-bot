import React, { useRef, useEffect } from 'react';
import { KAIArtifactCard } from './KAIArtifactCard';
import { ROLE_CONFIG } from '../../data/kaiData';
import { Badge } from '../ui/badge';
import {
  ChevronDown, ChevronUp, BookOpen, CreditCard, CheckSquare, Target,
  BarChart2, Mail, Zap, Users, Copy, Activity, AlertTriangle,
  Lightbulb, CheckCircle, HelpCircle, Search, ExternalLink, Sparkles,
  Brain, Eye, EyeOff
} from 'lucide-react';

const iconMap = {
  BookOpen, CreditCard, CheckSquare, Target, BarChart2, Mail, Zap, Users,
  Copy, Activity, AlertTriangle, Lightbulb, CheckCircle, HelpCircle, Search,
};

// Markdown-like bold formatter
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
  <div className="flex items-end gap-1.5 mb-4 animate-fade-in">
    <div className="flex items-center justify-center w-6 h-6 rounded-full flex-shrink-0"
      style={{ background: 'var(--gradient-kai)' }}>
      <Sparkles size={10} className="text-primary-foreground" />
    </div>
    <div className="message-kai px-3 py-2.5">
      <div className="flex items-center gap-1.5">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </div>
  </div>
);

const MessageBubble = ({ message, activeRole, showThinking, onToggleThinking, onActionClick }) => {
  const roleConfig = ROLE_CONFIG[activeRole];
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-end gap-1.5 mb-4 animate-fade-in-up ${
      isUser ? 'flex-row-reverse' : ''
    }`}>
      {/* Avatar */}
      {!isUser && (
        <div
          className="flex items-center justify-center w-6 h-6 rounded-full flex-shrink-0 mb-0.5"
          style={{ background: 'var(--gradient-kai)' }}
        >
          <Sparkles size={10} className="text-primary-foreground" />
        </div>
      )}

      <div className={`flex flex-col gap-1.5 ${isUser ? 'items-end' : 'items-start'} max-w-[85%]`}>
        {/* Thinking block */}
        {!isUser && message.thinking && (
          <button
            onClick={() => onToggleThinking(message.id)}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
          >
            <Brain size={11} className="group-hover:text-primary transition-colors" />
            <span>{showThinking ? 'Hide' : 'Show'} KAI\'s thinking</span>
            {showThinking ? <EyeOff size={10} /> : <Eye size={10} />}
          </button>
        )}

        {showThinking && message.thinking && (
          <div className="thinking-block px-3 py-2 w-full animate-scale-in">
            <pre className="text-xs whitespace-pre-wrap leading-relaxed">{message.thinking.content}</pre>
          </div>
        )}

        {/* Bubble */}
        <div className={isUser ? 'message-user px-3.5 py-2.5' : 'message-kai px-3.5 py-2.5'}>
          <p className={`text-sm leading-relaxed ${
            isUser ? 'text-primary-foreground' : 'text-foreground'
          }`}>
            <FormatText text={message.content} />
          </p>
        </div>

        {/* Artifacts */}
        {!isUser && message.artifacts && message.artifacts.length > 0 && (
          <div className="flex flex-col gap-2 w-full">
            {message.artifacts.map((artifact, idx) => (
              <div key={idx} className="animate-scale-in">
                <KAIArtifactCard artifact={artifact} />
              </div>
            ))}
          </div>
        )}

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {message.sources.map((source, idx) => (
              <div key={idx} className="flex items-center gap-1 px-2 py-1 rounded-full bg-muted border border-border">
                <ExternalLink size={10} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{source.label}</span>
                {source.page && <span className="text-xs text-muted-foreground/60">{source.page}</span>}
              </div>
            ))}
          </div>
        )}

        {/* Action buttons */}
        {!isUser && message.actions && message.actions.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {message.actions.map((action, idx) => {
              const ActionIcon = iconMap[action.icon];
              return (
                <button
                  key={idx}
                  onClick={() => onActionClick(action)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    borderColor: 'hsl(var(--primary) / 0.3)',
                    background: 'hsl(var(--primary) / 0.05)',
                    color: 'hsl(var(--primary))'
                  }}
                >
                  {ActionIcon && <ActionIcon size={11} />}
                  {action.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Timestamp */}
        <span className="text-xs text-muted-foreground/60 px-1">{message.timestamp}</span>
      </div>
    </div>
  );
};

export const KAIChatSurface = ({
  messages, isTyping, activeRole, showThinking,
  onToggleThinking, onActionClick, quickReplies,
  onQuickReply, welcomeMessage, messagesEndRef
}) => {
  const isEmptyHistory = !messages || messages.length === 0;

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto kai-scroll px-3 py-3">
        {/* Welcome message */}
        {isEmptyHistory ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 py-8">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-kai animate-pulse-ring"
              style={{ background: 'var(--gradient-kai)' }}
            >
              <Sparkles size={22} className="text-primary-foreground" />
            </div>
            <h3 className="font-heading text-base font-semibold text-foreground mb-2">
              I'm KAI
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <FormatText text={welcomeMessage || "How can I help you today?"} />
            </p>
          </div>
        ) : (
          <>
            {/* Welcome at top */}
            <div className="flex items-end gap-1.5 mb-4">
              <div
                className="flex items-center justify-center w-6 h-6 rounded-full flex-shrink-0 mb-0.5"
                style={{ background: 'var(--gradient-kai)' }}
              >
                <Sparkles size={10} className="text-primary-foreground" />
              </div>
              <div className="message-kai px-3.5 py-2.5 max-w-[85%]">
                <p className="text-sm leading-relaxed text-foreground">
                  <FormatText text={welcomeMessage} />
                </p>
              </div>
            </div>

            {/* Conversation messages */}
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                activeRole={activeRole}
                showThinking={showThinking[message.id]}
                onToggleThinking={onToggleThinking}
                onActionClick={onActionClick}
              />
            ))}
          </>
        )}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick replies */}
      {quickReplies && quickReplies.length > 0 && !isTyping && (
        <div className="px-3 pb-2">
          <div className="flex gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {quickReplies.slice(0, 4).map((reply, idx) => (
              <button
                key={idx}
                onClick={() => onQuickReply(reply)}
                className="flex-shrink-0 text-xs px-2.5 py-1.5 rounded-full border transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                style={{
                  borderColor: 'hsl(var(--primary) / 0.25)',
                  background: 'hsl(var(--primary) / 0.04)',
                  color: 'hsl(var(--primary))'
                }}
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
