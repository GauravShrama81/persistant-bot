import React, { useState } from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  ChevronDown, ChevronUp, BookOpen, CreditCard, CheckSquare, Target,
  BarChart2, Mail, Zap, Users, Copy, Activity, AlertTriangle,
  Lightbulb, CheckCircle, HelpCircle, Search, Map, Clock,
  Network, Image, Layout, MessageSquare, Table, ClipboardList,
  AlertCircle, GitBranch, Check, X, RotateCcw, ExternalLink,
  MessageCircle, Radar, TrendingUp, Star
} from 'lucide-react';

const iconMap = {
  BookOpen, CreditCard, CheckSquare, Target, BarChart2, Mail, Zap, Users,
  Copy, Activity, AlertTriangle, Lightbulb, CheckCircle, HelpCircle, Search,
  Map, Clock, Network, Image, Layout, MessageSquare, Table, ClipboardList,
  AlertCircle, GitBranch, MessageCircle, Radar, TrendingUp, Star,
};

// === ARTIFACT: Flashcards ===
const FlashcardsArtifact = ({ artifact }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState([]);
  const [stillLearning, setStillLearning] = useState([]);

  const card = artifact.cards[currentIdx];
  const total = artifact.cards.length;

  const next = () => { setCurrentIdx(i => (i + 1) % total); setFlipped(false); };
  const prev = () => { setCurrentIdx(i => (i - 1 + total) % total); setFlipped(false); };

  const markMastered = () => {
    setMastered(prev => [...prev, currentIdx]);
    next();
  };

  const markLearning = () => {
    setStillLearning(prev => [...prev, currentIdx]);
    next();
  };

  return (
    <div className="artifact-card">
      <div className="artifact-header flex items-center justify-between">
        <span>{artifact.title}</span>
        <span className="text-xs opacity-75">{currentIdx + 1} / {total}</span>
      </div>
      <div className="p-3">
        {/* Progress indicators */}
        <div className="flex gap-1 mb-3">
          {artifact.cards.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                mastered.includes(i)
                  ? 'bg-success'
                  : stillLearning.includes(i)
                  ? 'bg-warning'
                  : i === currentIdx
                  ? 'bg-primary'
                  : 'bg-border'
              }`}
            />
          ))}
        </div>

        {/* Card */}
        <div className="flashcard cursor-pointer mb-3" onClick={() => setFlipped(f => !f)}>
          <div className={`flashcard-inner ${flipped ? 'flipped' : ''}`} style={{ minHeight: '120px' }}>
            {/* Front */}
            <div
              className="flashcard-front rounded-xl p-4 flex flex-col items-center justify-center text-center"
              style={{
                background: 'var(--gradient-kai)',
                minHeight: '120px',
              }}
            >
              <span className="text-xs text-primary-foreground/70 mb-2 uppercase tracking-wider font-medium">Question</span>
              <span className="text-sm font-semibold text-primary-foreground leading-snug">{card.front}</span>
              <span className="text-xs text-primary-foreground/60 mt-2">Tap to reveal</span>
            </div>
            {/* Back */}
            <div
              className="flashcard-back rounded-xl p-4 flex flex-col items-center justify-center text-center bg-card border border-border"
              style={{ minHeight: '120px' }}
            >
              <span className="text-xs text-muted-foreground mb-2 uppercase tracking-wider font-medium">Answer</span>
              <span className="text-sm text-foreground leading-snug">{card.back}</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-2">
          <button onClick={prev} className="kai-icon-btn">
            <ChevronDown size={14} className="-rotate-90" />
          </button>
          {flipped && (
            <div className="flex gap-1.5 flex-1">
              <button
                onClick={markLearning}
                className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg border text-xs font-medium transition-colors"
                style={{ borderColor: 'hsl(var(--warning) / 0.4)', color: 'hsl(38 75% 38%)', background: 'hsl(var(--warning) / 0.08)' }}
              >
                <RotateCcw size={11} /> Still learning
              </button>
              <button
                onClick={markMastered}
                className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg border text-xs font-medium transition-colors"
                style={{ borderColor: 'hsl(var(--success) / 0.4)', color: 'hsl(152 52% 32%)', background: 'hsl(var(--success) / 0.08)' }}
              >
                <Check size={11} /> Got it!
              </button>
            </div>
          )}
          {!flipped && <div className="flex-1" />}
          <button onClick={next} className="kai-icon-btn">
            <ChevronDown size={14} className="rotate-90" />
          </button>
        </div>

        {mastered.length > 0 && (
          <div className="mt-2 text-xs text-center" style={{ color: 'hsl(152 52% 38%)' }}>
            {mastered.length} mastered · {stillLearning.length} still learning
          </div>
        )}
      </div>
    </div>
  );
};

// === ARTIFACT: Quiz ===
const QuizArtifact = ({ artifact }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [score, setScore] = useState(null);

  const question = artifact.questions[currentQ];
  const totalQ = artifact.questions.length;
  const allAnswered = Object.keys(answers).length === totalQ;

  const handleAnswer = (qIdx, aIdx) => {
    if (submitted[qIdx]) return;
    setAnswers(prev => ({ ...prev, [qIdx]: aIdx }));
    setSubmitted(prev => ({ ...prev, [qIdx]: true }));
  };

  const calcScore = () => {
    let correct = 0;
    artifact.questions.forEach((q, i) => {
      if (answers[i] === q.correct) correct++;
    });
    setScore(correct);
  };

  return (
    <div className="artifact-card">
      <div className="artifact-header flex items-center justify-between">
        <span>{artifact.title}</span>
        <span className="text-xs opacity-75">{currentQ + 1}/{totalQ}</span>
      </div>
      <div className="p-3">
        {score !== null ? (
          <div className="text-center py-4">
            <div className="text-3xl font-bold mb-1" style={{ color: score >= totalQ * 0.7 ? 'hsl(152 52% 38%)' : 'hsl(38 80% 45%)' }}>
              {score}/{totalQ}
            </div>
            <div className="text-sm text-muted-foreground mb-3">
              {score === totalQ ? '🎉 Perfect score!' : score >= totalQ * 0.7 ? '✅ Great work!' : '📚 Keep reviewing!'}
            </div>
            <button
              onClick={() => { setAnswers({}); setSubmitted({}); setCurrentQ(0); setScore(null); }}
              className="text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm font-medium text-foreground leading-snug mb-3">{question.q}</p>
            <div className="flex flex-col gap-2 mb-3">
              {question.options.map((opt, idx) => {
                const isSelected = answers[currentQ] === idx;
                const isCorrect = idx === question.correct;
                const wasSubmitted = submitted[currentQ];
                let cls = 'text-xs px-3 py-2 rounded-lg border text-left transition-all duration-200 ';
                if (wasSubmitted) {
                  if (isCorrect) cls += 'border-success/50 bg-success/10 text-success';
                  else if (isSelected && !isCorrect) cls += 'border-destructive/40 bg-destructive/8 text-destructive/80';
                  else cls += 'border-border text-muted-foreground';
                } else {
                  cls += isSelected
                    ? 'border-primary/50 bg-primary/8 text-foreground'
                    : 'border-border text-foreground hover:border-primary/40 hover:bg-muted/50 cursor-pointer';
                }

                return (
                  <button key={idx} className={cls} onClick={() => handleAnswer(currentQ, idx)}>
                    <div className="flex items-start gap-2">
                      <span className="font-medium">{opt}</span>
                    </div>
                  </button>
                );
              })}
            </div>
            {submitted[currentQ] && (
              <div className="text-xs p-2 rounded-lg mb-2" style={{ background: 'hsl(var(--primary) / 0.06)', borderLeft: '2px solid hsl(var(--primary))' }}>
                <span className="font-medium text-primary">Explanation: </span>
                <span className="text-foreground/80">{question.explanation}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <button
                className="text-xs text-muted-foreground hover:text-foreground disabled:opacity-40 transition-colors"
                onClick={() => setCurrentQ(q => q - 1)}
                disabled={currentQ === 0}
              >
                ← Prev
              </button>
              {currentQ < totalQ - 1 ? (
                <button
                  className="text-xs px-3 py-1 rounded-lg text-primary-foreground transition-colors disabled:opacity-40"
                  style={{ background: 'var(--gradient-kai)' }}
                  onClick={() => submitted[currentQ] && setCurrentQ(q => q + 1)}
                  disabled={!submitted[currentQ]}
                >
                  Next →
                </button>
              ) : (
                <button
                  className="text-xs px-3 py-1 rounded-lg text-primary-foreground disabled:opacity-40"
                  style={{ background: 'var(--gradient-kai)' }}
                  onClick={calcScore}
                  disabled={!allAnswered}
                >
                  See Results
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// === ARTIFACT: Info Cards ===
const InfoCardsArtifact = ({ artifact }) => {
  const colorStyles = {
    blue: { bg: 'hsl(220 70% 50% / 0.08)', border: 'hsl(220 70% 50% / 0.25)', text: 'hsl(220 70% 38%)' },
    purple: { bg: 'hsl(270 55% 50% / 0.08)', border: 'hsl(270 55% 50% / 0.25)', text: 'hsl(270 55% 38%)' },
    teal: { bg: 'hsl(185 62% 32% / 0.08)', border: 'hsl(185 62% 32% / 0.25)', text: 'hsl(185 62% 28%)' },
    green: { bg: 'hsl(152 52% 38% / 0.08)', border: 'hsl(152 52% 38% / 0.25)', text: 'hsl(152 52% 30%)' },
    orange: { bg: 'hsl(30 85% 55% / 0.08)', border: 'hsl(30 85% 55% / 0.25)', text: 'hsl(30 75% 38%)' },
  };

  return (
    <div className="artifact-card">
      <div className="artifact-header">{artifact.title}</div>
      <div className="p-3 flex flex-col gap-2">
        {artifact.items.map((item, idx) => {
          const style = colorStyles[item.color] || colorStyles.teal;
          return (
            <div key={idx} className="rounded-lg p-3 border" style={{ background: style.bg, borderColor: style.border }}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base">{item.icon}</span>
                <span className="text-xs font-semibold" style={{ color: style.text }}>{item.title}</span>
              </div>
              <p className="text-xs text-foreground/80 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// === ARTIFACT: At-Risk Table ===
const AtRiskTableArtifact = ({ artifact }) => {
  const riskColors = {
    high: { dot: 'bg-destructive', text: 'text-destructive', bg: 'bg-destructive/8' },
    medium: { dot: 'bg-warning', text: 'text-warning/80', bg: 'bg-warning/8' },
    low: { dot: 'bg-success', text: 'text-success', bg: 'bg-success/10' },
  };

  return (
    <div className="artifact-card">
      <div className="artifact-header">{artifact.title}</div>
      <div className="divide-y divide-border">
        {artifact.students.map((student, idx) => {
          const risk = riskColors[student.risk] || riskColors.medium;
          return (
            <div key={idx} className={`p-3 ${risk.bg}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${risk.dot}`} />
                  <span className="text-sm font-medium text-foreground">{student.name}</span>
                </div>
                <span className={`text-xs font-semibold uppercase tracking-wide ${risk.text}`}>{student.risk}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-1.5 ml-4">{student.signal}</p>
              <div className="ml-4 flex items-center gap-1.5">
                <span className="text-xs font-medium" style={{ color: 'hsl(var(--primary))' }}>→ {student.action}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// === ARTIFACT: Attention Groups (K12) ===
const AttentionGroupsArtifact = ({ artifact }) => {
  const groupColors = {
    red: { bg: 'bg-red-50', border: 'border-red-200', label: 'text-red-700', dot: 'bg-red-500' },
    orange: { bg: 'bg-orange-50', border: 'border-orange-200', label: 'text-orange-700', dot: 'bg-orange-500' },
    yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', label: 'text-yellow-700', dot: 'bg-yellow-500' },
  };

  return (
    <div className="artifact-card">
      <div className="artifact-header">{artifact.title}</div>
      <div className="p-3 flex flex-col gap-2">
        {artifact.groups.map((group, idx) => {
          const c = groupColors[group.color] || groupColors.orange;
          return (
            <div key={idx} className={`rounded-lg p-2.5 border ${c.bg} ${c.border}`}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${c.dot}`} />
                  <span className={`text-xs font-semibold ${c.label}`}>{group.label}</span>
                </div>
                <span className="text-xs text-muted-foreground">{group.students.length} students</span>
              </div>
              <div className="flex flex-wrap gap-1 mb-1.5">
                {group.students.map((name, i) => (
                  <span key={i} className="text-xs px-2 py-0.5 bg-card rounded-full border border-border text-foreground">
                    {name}
                  </span>
                ))}
              </div>
              <span className="text-xs font-medium" style={{ color: 'hsl(var(--primary))' }}>→ {group.action}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// === ARTIFACT: Nudge Draft ===
const NudgeDraftArtifact = ({ artifact }) => {
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(artifact.content);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="artifact-card">
        <div className="artifact-header">{artifact.title}</div>
        <div className="p-4 text-center">
          <Check size={24} className="text-success mx-auto mb-2" />
          <p className="text-sm font-medium text-foreground">Nudge sent successfully!</p>
          <p className="text-xs text-muted-foreground mt-1">Sent to: {artifact.to}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="artifact-card">
      <div className="artifact-header flex items-center justify-between">
        <span>{artifact.title}</span>
        <div className="flex items-center gap-1.5 text-xs text-primary-foreground/70">
          <span>{artifact.tone}</span>
        </div>
      </div>
      <div className="p-3">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-xs text-muted-foreground">To:</span>
          <span className="text-xs font-medium text-foreground">{artifact.to}</span>
        </div>
        {editing ? (
          <textarea
            className="w-full text-xs text-foreground bg-kai-surface border border-border rounded-lg p-2.5 resize-none leading-relaxed"
            rows={4}
            value={content}
            onChange={e => setContent(e.target.value)}
            style={{ outline: 'none', boxShadow: '0 0 0 2px hsl(var(--primary) / 0.2)' }}
          />
        ) : (
          <p className="text-xs text-foreground leading-relaxed p-2.5 bg-kai-surface border border-kai-border rounded-lg">
            {content}
          </p>
        )}
        <div className="flex items-center gap-2 mt-2.5">
          <button
            onClick={() => setEditing(e => !e)}
            className="text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors"
          >
            {editing ? 'Done editing' : 'Edit'}
          </button>
          <button
            onClick={() => setSent(true)}
            className="text-xs px-3 py-1.5 rounded-lg text-primary-foreground transition-colors flex-1"
            style={{ background: 'var(--gradient-kai)' }}
          >
            Send Nudge
          </button>
        </div>
      </div>
    </div>
  );
};

// === ARTIFACT: Simple Explain (K12) ===
const SimpleExplainArtifact = ({ artifact }) => (
  <div className="artifact-card">
    <div className="artifact-header">{artifact.title}</div>
    <div className="p-3">
      {/* Analogy */}
      <div className="rounded-xl p-3 mb-3" style={{ background: 'hsl(var(--primary) / 0.06)', border: '1px solid hsl(var(--primary) / 0.15)' }}>
        <p className="text-sm text-foreground leading-relaxed">{artifact.analogy}</p>
      </div>
      {/* Points */}
      <div className="flex flex-col gap-2 mb-3">
        {artifact.points.map((pt, i) => (
          <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-muted/50">
            <span className="text-lg leading-none">{pt.icon}</span>
            <div>
              <span className="text-xs font-semibold text-foreground block mb-0.5">{pt.term}</span>
              <span className="text-xs text-foreground/80 leading-relaxed">{pt.desc}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Fun fact */}
      {artifact.funFact && (
        <div className="rounded-lg p-2.5" style={{ background: 'hsl(38 80% 55% / 0.08)', border: '1px solid hsl(38 80% 55% / 0.25)' }}>
          <p className="text-xs text-foreground/80 leading-relaxed">{artifact.funFact}</p>
        </div>
      )}
    </div>
  </div>
);

// === ARTIFACT: Rubric ===
const RubricArtifact = ({ artifact }) => (
  <div className="artifact-card">
    <div className="artifact-header">{artifact.title}</div>
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left p-2 text-muted-foreground font-medium">Criterion</th>
            <th className="text-left p-2" style={{ color: 'hsl(152 52% 38%)' }}>Excellent</th>
            <th className="text-left p-2" style={{ color: 'hsl(38 80% 45%)' }}>Good</th>
            <th className="text-left p-2" style={{ color: 'hsl(0 65% 50%)' }}>Needs Work</th>
          </tr>
        </thead>
        <tbody>
          {artifact.criteria.map((row, i) => (
            <tr key={i} className={`border-b border-border/50 ${i % 2 === 0 ? 'bg-muted/30' : ''}`}>
              <td className="p-2 font-medium text-foreground">{row.name}</td>
              <td className="p-2 text-foreground/80">{row.excellent}</td>
              <td className="p-2 text-foreground/80">{row.good}</td>
              <td className="p-2 text-foreground/80">{row.needs_work}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// === ARTIFACT: Lesson Variants ===
const LessonVariantsArtifact = ({ artifact }) => {
  const [approved, setApproved] = useState([]);

  return (
    <div className="artifact-card">
      <div className="artifact-header flex items-center justify-between">
        <span>{artifact.title}</span>
        <span className="text-xs opacity-70">Requires review</span>
      </div>
      <div className="p-3 flex flex-col gap-2">
        {artifact.variants.map((variant, idx) => (
          <div key={idx} className="rounded-lg border p-3 bg-card" style={{ borderColor: 'hsl(var(--border))' }}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-foreground">{variant.label}</span>
              {approved.includes(idx) ? (
                <span className="text-xs font-medium flex items-center gap-1" style={{ color: 'hsl(152 52% 38%)' }}>
                  <Check size={11} /> Approved
                </span>
              ) : (
                <button
                  onClick={() => setApproved(prev => [...prev, idx])}
                  className="text-xs px-2 py-0.5 rounded-lg text-primary-foreground"
                  style={{ background: 'var(--gradient-kai)' }}
                >
                  Approve
                </button>
              )}
            </div>
            <div className="flex gap-2 mb-1.5">
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'hsl(var(--primary) / 0.08)', color: 'hsl(var(--primary))' }}>
                {variant.readingLevel}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                {variant.style}
              </span>
            </div>
            <p className="text-xs text-foreground/75 leading-relaxed">{variant.desc}</p>
            <p className="text-xs text-muted-foreground mt-1">Target: {variant.targetStudents}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// === MAIN ARTIFACT CARD ===
export const KAIArtifactCard = ({ artifact }) => {
  switch (artifact.type) {
    case 'flashcards': return <FlashcardsArtifact artifact={artifact} />;
    case 'quiz': return <QuizArtifact artifact={artifact} />;
    case 'info_cards': return <InfoCardsArtifact artifact={artifact} />;
    case 'at_risk_table': return <AtRiskTableArtifact artifact={artifact} />;
    case 'attention_groups': return <AttentionGroupsArtifact artifact={artifact} />;
    case 'nudge_draft': return <NudgeDraftArtifact artifact={artifact} />;
    case 'simple_explain': return <SimpleExplainArtifact artifact={artifact} />;
    case 'rubric': return <RubricArtifact artifact={artifact} />;
    case 'lesson_variants': return <LessonVariantsArtifact artifact={artifact} />;
    default: return null;
  }
};
