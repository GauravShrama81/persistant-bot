import React, { useCallback, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { KAIArtifactCard } from './KAIArtifactCard';
import ArtifactRenderer from './ArtifactRenderer';
import { ROLE_CONFIG, MESSAGE_SUGGESTIONS } from '../../data/kaiData';
import { useVoiceInput } from '../../hooks/useVoiceInput';
import {
  Sparkles, Brain, ExternalLink, Mic, MicOff, Send, Plus,
  RotateCcw, MapPin, X, ChevronDown,
} from 'lucide-react';
import {
  CreditCard, CheckSquare, Target, BarChart2, Mail, Zap,
  Users, Copy, Activity, AlertTriangle, Lightbulb, CheckCircle, Search,
  BookOpen,
} from 'lucide-react';

const actionIconMap = {
  BookOpen, CreditCard, CheckSquare, Target, BarChart2, Mail, Zap, Users,
  Copy, Activity, AlertTriangle, Lightbulb, CheckCircle, Search,
};

/* ─ bold-text renderer ─────────────────────────────── */
const Fmt = ({ text }) => {
  if (!text) return null;
  return (
    <>
      {text.split(/\*\*(.*?)\*\*/g).map((p, i) =>
        i % 2 === 1
          ? <strong key={i} className="font-semibold">{p}</strong>
          : <span key={i}>{p}</span>
      )}
    </>
  );
};

/* ─ Typing indicator ────────────────────────────── */
const TypingIndicator = () => (
  <div className="flex items-end gap-2 mb-3 animate-fade-in-up">
    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ background: 'var(--gradient-kai)' }}>
      <Sparkles size={10} className="text-white" />
    </div>
    <div className="kai-msg-ai">
      <div className="flex items-center gap-1.5 py-0.5">
        <div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" />
      </div>
    </div>
  </div>
);

/* ─ Suggested reply chips (below each AI message) ──────── */
const SuggestedReplies = ({ role, msgType, onSelect }) => {
  const buckets = MESSAGE_SUGGESTIONS[role] || {};
  const chips   = buckets[msgType] || buckets.default || [];
  if (!chips.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {chips.map((chip, i) => (
        <button
          key={i}
          onClick={() => onSelect(chip)}
          className="kai-suggested-reply"
        >
          {chip}
        </button>
      ))}
    </div>
  );
};

/* ─ Context chip for input area ────────────────────── */
const ContextChip = ({ context }) => {
  if (!context) return null;
  const label = context.breadcrumb?.[context.breadcrumb.length - 1] || '';
  const detail = context.assignment || (context.attentionCount ? `${context.attentionCount} need attention` : '') ||
                 (context.atRiskCount ? `${context.atRiskCount} at-risk` : '');
  if (!label) return null;
  return (
    <div className="mb-2">
      <div className="kai-context-chip inline-flex">
        <MapPin size={10} className="flex-shrink-0" />
        <span className="truncate max-w-56 font-medium">{label}</span>
        {detail && (
          <span className="ml-1 opacity-70 truncate max-w-32">· {detail}</span>
        )}
      </div>
    </div>
  );
};

/* ─ Voice button ─────────────────────────────── */
const VoiceButton = ({ isListening, isSupported, interimText, onToggle }) => {
  if (!isSupported) return null;
  return (
    <button
      onClick={onToggle}
      title={isListening ? 'Stop recording' : 'Speak to KAI'}
      className={`w-7 h-7 flex items-center justify-center rounded-md transition-all ${
        isListening
          ? 'text-white voice-pulse'
          : 'text-muted-foreground hover:bg-muted'
      }`}
      style={isListening ? { background: 'hsl(0 72% 51%)' } : {}}
    >
      {isListening ? <MicOff size={13} /> : <Mic size={13} />}
    </button>
  );
};

/* ══ MAIN COMPONENT ═══════════════════════════════════════ */
export const KAIChatSurface = ({
  messages, isTyping, activeRole, showThinking,
  onToggleThinking, onActionClick, onQuickReply,
  welcomeMessage, messagesEndRef,
  /* Input props */
  inputValue, setInputValue, sendMessage, context,
}) => {
  const isEmpty = !messages || messages.length === 0;

  /* Voice hook — appends transcript to input */
  const handleTranscript = useCallback((text) => {
    setInputValue(prev => (prev ? prev + ' ' + text : text).trim());
  }, [setInputValue]);

  const { isListening, isSupported, interimText, toggleListening } =
    useVoiceInput({ onTranscript: handleTranscript });

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(inputValue); }
  };

  // Effective input value — shows interim while listening
  const displayValue = isListening && interimText
    ? (inputValue ? inputValue + ' ' + interimText : interimText)
    : inputValue;

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ── Message area ── */}
      <div className="flex-1 kai-scroll px-3 py-3">
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6 py-8">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: 'var(--gradient-kai)' }}
            >
              <Sparkles size={20} className="text-white" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-52">
              <Fmt text={welcomeMessage || 'How can I help you today?'} />
            </p>
          </div>
        ) : (
          <>
            {/* Welcome bubble */}
            <div className="flex items-end gap-2 mb-3">
              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5"
                style={{ background: 'var(--gradient-kai)' }}>
                <Sparkles size={10} className="text-white" />
              </div>
              <div className="kai-msg-ai">
                <Fmt text={welcomeMessage} />
              </div>
            </div>

            {/* Conversation */}
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              const isLast = idx === messages.length - 1;
              return (
                <div key={msg.id}
                  className={`flex mb-3 animate-fade-in-up ${
                    isUser ? 'justify-end' : 'items-end gap-2'
                  }`}
                >
                  {!isUser && (
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5"
                      style={{ background: 'var(--gradient-kai)' }}>
                      <Sparkles size={10} className="text-white" />
                    </div>
                  )}

                  <div className={`flex flex-col gap-1.5 ${
                    isUser ? 'items-end' : 'items-start'
                  } max-w-[86%]`}>

                    {/* Thinking toggle */}
                    {!isUser && msg.thinking && (
                      <button
                        onClick={() => onToggleThinking(msg.id)}
                        className="flex items-center gap-1 text-xs transition-colors"
                        style={{ color: 'hsl(var(--muted-foreground) / 0.65)' }}
                      >
                        <Brain size={10} />
                        <span>{showThinking[msg.id] ? 'Hide' : 'Show'} thinking</span>
                      </button>
                    )}
                    {showThinking[msg.id] && msg.thinking && (
                      <div className="thinking-block w-full animate-scale-in">
                        <pre className="text-xs whitespace-pre-wrap leading-relaxed">{msg.thinking.content}</pre>
                      </div>
                    )}

                    {/* Bubble */}
                    {isUser ? (
                      <div className="kai-msg-user">{msg.content}</div>
                    ) : (
                      <div className="kai-msg-ai prose prose-sm max-w-none">
                        <ReactMarkdown 
                          remarkPlugins={[remarkGfm]}
                          components={{
                            // Customize markdown rendering
                            p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                            ul: ({node, ...props}) => <ul className="mb-2 list-disc list-inside" {...props} />,
                            ol: ({node, ...props}) => <ol className="mb-2 list-decimal list-inside" {...props} />,
                            code: ({node, inline, ...props}) => 
                              inline ? 
                                <code className="px-1.5 py-0.5 rounded text-xs font-mono" style={{backgroundColor: 'hsl(var(--muted))'}} {...props} /> :
                                <code className="block p-2 rounded text-xs font-mono my-2" style={{backgroundColor: 'hsl(var(--muted))'}} {...props} />,
                            strong: ({node, ...props}) => <strong className="font-semibold" style={{color: 'hsl(var(--primary))'}} {...props} />,
                          }}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    )}

                    {/* Artifacts - use new renderer */}
                    {!isUser && msg.artifacts?.map((artifact, i) => (
                      <div key={i} className="w-full animate-scale-in">
                        <ArtifactRenderer artifact={artifact} />
                      </div>
                    ))}

                    {/* Sources */}
                    {!isUser && msg.sources?.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {msg.sources.map((src, i) => (
                          <div key={i} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted border border-border">
                            <ExternalLink size={9} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{src.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Action buttons */}
                    {!isUser && msg.actions?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.actions.map((action, i) => {
                          const Icon = actionIconMap[action.icon];
                          return (
                            <button key={i} onClick={() => onActionClick(action)}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium transition-all hover:-translate-y-0.5"
                              style={{
                                borderColor: 'hsl(var(--primary) / 0.3)',
                                background:  'hsl(var(--primary) / 0.05)',
                                color:       'hsl(var(--primary))'
                              }}
                            >
                              {Icon && <Icon size={10} />}{action.label}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* ─ Suggested replies — dynamic from AI or fallback to static ─ */}
                    {!isUser && !isTyping && (
                      msg.suggestedReplies && msg.suggestedReplies.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {msg.suggestedReplies.map((reply, i) => (
                            <button
                              key={i}
                              onClick={() => sendMessage(reply)}
                              className="kai-suggested-reply"
                            >
                              {reply}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <SuggestedReplies
                          role={activeRole}
                          msgType={msg.skillType || 'default'}
                          onSelect={(chip) => { sendMessage(chip); }}
                        />
                      )
                    )}

                    <span className="text-xs px-1" style={{ color: 'hsl(var(--muted-foreground) / 0.45)' }}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* ── Input area (with context chip + voice) ── */}
      <div className="kai-input-area">
        {/* Context chip */}
        <ContextChip context={context} />

        {/* Voice interim banner */}
        {isListening && interimText && (
          <div
            className="mb-2 px-3 py-1.5 rounded-lg text-xs italic"
            style={{
              background: 'hsl(0 72% 51% / 0.07)',
              border: '1px solid hsl(0 72% 51% / 0.2)',
              color: 'hsl(0 65% 40%)'
            }}
          >
            "{interimText}"
          </div>
        )}

        <div className="kai-input-box">
          <textarea
            value={displayValue}
            onChange={e => !isListening && setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? 'Listening…' : 'Ask KAI…'}
            readOnly={isListening}
            rows={1}
            className="flex-1 text-sm text-foreground bg-transparent resize-none outline-none placeholder:text-muted-foreground leading-relaxed py-0.5"
            style={{ maxHeight: '80px', minHeight: '20px' }}
            onInput={e => {
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 80) + 'px';
            }}
          />
          <div className="flex items-center gap-1 flex-shrink-0">
            <button className="w-7 h-7 flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted transition-colors">
              <Plus size={14} />
            </button>
            {/* Mic button */}
            <VoiceButton
              isListening={isListening}
              isSupported={isSupported}
              interimText={interimText}
              onToggle={toggleListening}
            />
            {/* Send button */}
            <button
              onClick={() => sendMessage(inputValue)}
              disabled={!inputValue.trim() || isListening}
              className="w-7 h-7 flex items-center justify-center rounded-md transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90"
              style={{ background: 'var(--gradient-kai)' }}
            >
              <Send size={12} className="text-white" />
            </button>
          </div>
        </div>

        {/* Footer hint */}
        <div className="flex items-center justify-between mt-2">
          <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground) / 0.55)' }}>
            Enter to send · Shift+Enter for new line
          </p>
          {isListening && (
            <span className="text-xs font-medium flex items-center gap-1" style={{ color: 'hsl(0 72% 51%)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Recording
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
