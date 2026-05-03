import { useState, useCallback } from 'react';
import { Brain, CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlassCard } from '../ui/GlassCard';
import { quizQuestions } from '../../data/quiz';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { trackFeatureUse } from '../../utils/analytics';

export function QuizSection() {
  const { user, updateProfile } = useAuth();
  const { isDark } = useTheme();
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const question = quizQuestions[currentQ];

  const handleSelect = useCallback((index: number) => {
    if (showResult) return;
    setSelected(index);
    setShowResult(true);
    const newAnswers = { ...answers, [question.id]: index };
    setAnswers(newAnswers);

    if (index === question.correctIndex) {
      setScore((s) => s + 1);
    }

    if (user) {
      updateProfile({ quiz_answers: newAnswers });
    }

    trackFeatureUse('quiz-answer');
  }, [showResult, answers, question, user, updateProfile]);

  const nextQuestion = useCallback(() => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
      const finalScore = Math.round(((score + (selected === question.correctIndex ? 1 : 0)) / quizQuestions.length) * 100);
      if (user) {
        updateProfile({ readiness_score: finalScore });
      }
      trackFeatureUse('quiz-complete');
    }
  }, [currentQ, score, selected, question, user, updateProfile]);

  const restart = useCallback(() => {
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
    setAnswers({});
  }, []);

  if (finished) {
    const finalScore = Math.round((score / quizQuestions.length) * 100);
    return (
      <section id="quiz" className="section-padding relative" aria-label="Quiz results">
        <div className="max-w-lg mx-auto">
          <ScrollReveal>
            <GlassCard className="p-8 text-center" glow="blue">
              <Trophy className="w-12 h-12 text-tricolor-saffron mx-auto mb-4" />
              <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Quiz Complete!</h3>
              <p className={`mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>You scored {score} out of {quizQuestions.length}</p>

              <div className="relative w-32 h-32 mx-auto mb-6">
                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" className={isDark ? 'stroke-navy-700' : 'stroke-slate-200'} strokeWidth="8" />
                  <circle
                    cx="60" cy="60" r="50" fill="none"
                    stroke="url(#scoreGrad)" strokeWidth="8"
                    strokeDasharray={`${finalScore * 3.14} 314`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FF9933" />
                      <stop offset="100%" stopColor="#138808" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{finalScore}%</span>
                </div>
              </div>

              <p className={`text-sm mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {finalScore >= 80 ? 'Excellent! You know your democracy well.' :
                 finalScore >= 50 ? 'Good start! Keep learning about Indian elections.' :
                 'Keep exploring! Our AI assistant can help you learn more.'}
              </p>

              <button
                onClick={restart}
                className="px-6 py-2.5 bg-gradient-to-r from-tricolor-saffron to-tricolor-green text-white font-medium rounded-xl hover:opacity-90 transition-all flex items-center gap-2 mx-auto"
              >
                <RotateCcw className="w-4 h-4" />
                Try Again
              </button>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="section-padding relative" aria-label="Civic knowledge quiz">
      <div className="max-w-2xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-tricolor-saffron mb-3 tracking-wider uppercase">Test Yourself</p>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Civic <span className="text-gradient-tricolor">Quiz</span>
            </h2>
            <p className={`max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              How well do you know Indian democracy? Take this quiz to find out.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <GlassCard className="p-6" hover={false}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-tricolor-saffron" />
                <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>Question {currentQ + 1} of {quizQuestions.length}</span>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${isDark ? 'bg-white/5 text-slate-500' : 'bg-black/5 text-slate-400'}`}>{question.category}</span>
            </div>

            <div className={`h-1.5 rounded-full mb-6 overflow-hidden ${isDark ? 'bg-navy-700' : 'bg-slate-200'}`}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-tricolor-saffron to-tricolor-green transition-all duration-500"
                style={{ width: `${((currentQ + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>

            <h3 className={`text-lg font-semibold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>{question.question}</h3>

            <div className="space-y-3" role="radiogroup" aria-label="Answer options">
              {question.options.map((option, index) => {
                const isCorrect = index === question.correctIndex;
                const isSelected = selected === index;
                let optionStyle = isDark
                  ? 'glass-light text-slate-300 hover:bg-white/10 hover:text-white'
                  : 'bg-white/50 text-slate-600 hover:bg-white/80 hover:text-slate-900 border border-black/5';

                if (showResult) {
                  if (isCorrect) optionStyle = 'bg-tricolor-green/10 border-tricolor-green/30 text-tricolor-green';
                  else if (isSelected && !isCorrect) optionStyle = 'bg-civic-rose/10 border-civic-rose/30 text-civic-rose';
                  else optionStyle = isDark ? 'bg-navy-700/50 text-slate-500' : 'bg-slate-100/50 text-slate-300';
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleSelect(index)}
                    disabled={showResult}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${optionStyle}`}
                    role="radio"
                    aria-checked={isSelected ?? false}
                  >
                    <span className="flex-shrink-0 w-7 h-7 rounded-full border border-current/30 flex items-center justify-center text-xs font-medium">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1 text-sm">{option}</span>
                    {showResult && isCorrect && <CheckCircle2 className="w-5 h-5 flex-shrink-0" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="w-5 h-5 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>

            {showResult && (
              <div className={`mt-4 p-4 rounded-xl animate-fade-in ${isDark ? 'bg-white/5' : 'bg-black/3'}`}>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{question.explanation}</p>
              </div>
            )}

            {showResult && (
              <button
                onClick={nextQuestion}
                className="mt-6 w-full py-3 bg-gradient-to-r from-tricolor-saffron to-tricolor-green text-white font-medium rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                {currentQ < quizQuestions.length - 1 ? (
                  <>Next Question <ArrowRight className="w-4 h-4" /></>
                ) : (
                  <>See Results <Trophy className="w-4 h-4" /></>
                )}
              </button>
            )}
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
