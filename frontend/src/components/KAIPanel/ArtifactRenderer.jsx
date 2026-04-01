import React from 'react';

const ArtifactRenderer = ({ artifact }) => {
  if (!artifact) return null;

  const { type, title } = artifact;

  switch (type) {
    case 'table':
      return (
        <div className="artifact-table my-3 overflow-hidden rounded-lg border" style={{ borderColor: 'hsl(var(--border))' }}>
          {title && (
            <div className="px-4 py-2 font-semibold text-sm" style={{ backgroundColor: 'hsl(var(--primary) / 0.1)', color: 'hsl(var(--primary))' }}>
              {title}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: 'hsl(var(--muted))' }}>
                  {artifact.headers?.map((header, idx) => (
                    <th key={idx} className="px-4 py-2 text-left font-medium">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {artifact.rows?.map((row, rowIdx) => (
                  <tr key={rowIdx} className="border-t" style={{ borderColor: 'hsl(var(--border))' }}>
                    {row.map((cell, cellIdx) => (
                      <td key={cellIdx} className="px-4 py-2">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'infographic':
      return (
        <div className="artifact-infographic my-3">
          {title && (
            <div className="mb-2 font-semibold text-sm" style={{ color: 'hsl(var(--primary))' }}>
              {title}
            </div>
          )}
          {artifact.image_url ? (
            <img 
              src={artifact.image_url} 
              alt={title || 'Infographic'}
              className="w-full rounded-lg shadow-md"
            />
          ) : artifact.image_prompt ? (
            <div className="p-4 rounded-lg border-2 border-dashed" style={{ borderColor: 'hsl(var(--border))', backgroundColor: 'hsl(var(--muted) / 0.3)' }}>
              <p className="text-sm text-muted-foreground">🎨 Generating infographic...</p>
              <p className="text-xs text-muted-foreground mt-1">{artifact.image_prompt}</p>
            </div>
          ) : null}
        </div>
      );

    case 'flashcard':
      return (
        <div className="artifact-flashcard my-3">
          {title && (
            <div className="mb-2 font-semibold text-sm" style={{ color: 'hsl(var(--primary))' }}>
              {title}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {artifact.cards?.map((card, idx) => (
              <FlashCard key={idx} front={card.front} back={card.back} />
            ))}
          </div>
        </div>
      );

    case 'quiz':
      return (
        <div className="artifact-quiz my-3">
          {title && (
            <div className="mb-2 font-semibold text-sm" style={{ color: 'hsl(var(--primary))' }}>
              {title}
            </div>
          )}
          <div className="space-y-3">
            {artifact.questions?.map((question, idx) => (
              <QuizQuestion key={idx} question={question} questionNumber={idx + 1} />
            ))}
          </div>
        </div>
      );

    case 'checklist':
      return (
        <div className="artifact-checklist my-3 p-4 rounded-lg border" style={{ borderColor: 'hsl(var(--border))' }}>
          {title && (
            <div className="mb-3 font-semibold text-sm" style={{ color: 'hsl(var(--primary))' }}>
              {title}
            </div>
          )}
          <div className="space-y-2">
            {artifact.items?.map((item, idx) => (
              <ChecklistItem key={idx} text={item} />
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
};

// FlashCard Component
const FlashCard = ({ front, back }) => {
  const [isFlipped, setIsFlipped] = React.useState(false);

  return (
    <div 
      className="flashcard relative h-32 cursor-pointer perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`flashcard-inner w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        <div className="flashcard-face flashcard-front absolute w-full h-full p-4 rounded-lg border-2 flex items-center justify-center text-center backface-hidden" style={{ borderColor: 'hsl(var(--primary))', backgroundColor: 'hsl(var(--card))' }}>
          <p className="text-sm font-medium">{front}</p>
        </div>
        <div className="flashcard-face flashcard-back absolute w-full h-full p-4 rounded-lg flex items-center justify-center text-center backface-hidden rotate-y-180" style={{ backgroundColor: 'hsl(var(--primary))', color: 'white' }}>
          <p className="text-sm">{back}</p>
        </div>
      </div>
    </div>
  );
};

// Quiz Question Component
const QuizQuestion = ({ question, questionNumber }) => {
  const [selectedAnswer, setSelectedAnswer] = React.useState(null);
  const [showFeedback, setShowFeedback] = React.useState(false);

  const handleAnswer = (answerIdx) => {
    setSelectedAnswer(answerIdx);
    setShowFeedback(true);
  };

  const isCorrect = selectedAnswer === question.correct_answer;

  return (
    <div className="quiz-question p-4 rounded-lg border" style={{ borderColor: 'hsl(var(--border))', backgroundColor: 'hsl(var(--card))' }}>
      <div className="font-medium text-sm mb-3">
        {questionNumber}. {question.question}
      </div>
      <div className="space-y-2">
        {question.options?.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(idx)}
            disabled={showFeedback}
            className={`w-full text-left px-4 py-2 rounded-md border transition-colors ${
              showFeedback
                ? idx === question.correct_answer
                  ? 'border-green-500 bg-green-50 text-green-900'
                  : idx === selectedAnswer
                  ? 'border-red-500 bg-red-50 text-red-900'
                  : 'border-gray-200 bg-gray-50 text-gray-600'
                : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
            }`}
          >
            <span className="text-sm">{option}</span>
          </button>
        ))}
      </div>
      {showFeedback && (
        <div className={`mt-3 p-3 rounded-md text-sm ${isCorrect ? 'bg-green-50 text-green-900' : 'bg-red-50 text-red-900'}`}>
          {isCorrect ? '✅ Correct!' : '❌ Incorrect.'} {question.explanation}
        </div>
      )}
    </div>
  );
};

// Checklist Item Component
const ChecklistItem = ({ text }) => {
  const [isChecked, setIsChecked] = React.useState(false);

  return (
    <label className="flex items-center gap-2 cursor-pointer hover:bg-muted/30 p-2 rounded transition-colors">
      <input 
        type="checkbox" 
        checked={isChecked}
        onChange={(e) => setIsChecked(e.target.checked)}
        className="w-4 h-4 rounded"
        style={{ accentColor: 'hsl(var(--primary))' }}
      />
      <span className={`text-sm ${isChecked ? 'line-through text-muted-foreground' : ''}`}>
        {text}
      </span>
    </label>
  );
};

export default ArtifactRenderer;
