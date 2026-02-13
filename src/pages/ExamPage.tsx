import { useState } from 'react';
import { useProgress } from '@/contexts/ProgressContext';
import { motion } from 'framer-motion';
import { ClipboardCheck, CheckCircle, XCircle } from 'lucide-react';

const questions = [
  { q: 'What is a stop-loss order?', options: ['A profit target', 'An order to limit losses', 'A market order', 'A pending order'], answer: 1 },
  { q: 'What is the recommended risk per trade?', options: ['10%', '5%', '1-2%', '50%'], answer: 2 },
  { q: 'What does RSI stand for?', options: ['Relative Strength Index', 'Real Stock Indicator', 'Random Signal Index', 'Rate of Stock Increase'], answer: 0 },
  { q: 'What is a candlestick pattern?', options: ['A decoration', 'A chart visualization', 'A trading strategy name', 'An order type'], answer: 1 },
  { q: 'What is leverage in trading?', options: ['A physical tool', 'Borrowed capital for trading', 'A tax benefit', 'A type of stock'], answer: 1 },
  { q: 'What is a pip in forex?', options: ['A fruit seed', 'Smallest price movement', 'A trading platform', 'A broker fee'], answer: 1 },
  { q: 'What does diversification mean?', options: ['Buying one stock', 'Spreading investments', 'Selling everything', 'Day trading only'], answer: 1 },
  { q: 'What is a bull market?', options: ['Falling prices', 'Rising prices', 'Stagnant market', 'Volatile market'], answer: 1 },
  { q: 'What is the purpose of backtesting?', options: ['To predict future', 'Test strategy on historical data', 'To cheat the market', 'None'], answer: 1 },
  { q: 'What is position sizing?', options: ['Physical size of desk', 'Amount invested per trade', 'Number of monitors', 'None'], answer: 1 },
  { q: 'What is a bear market?', options: ['Rising prices', 'Falling prices', 'No change', 'High volatility'], answer: 1 },
  { q: 'What is fundamental analysis?', options: ['Chart patterns', 'Economic data analysis', 'Random guessing', 'Astrology'], answer: 1 },
  { q: 'What is a moving average?', options: ['A gym exercise', 'Price average over time', 'A broker fee', 'A candlestick'], answer: 1 },
  { q: 'What is market capitalization?', options: ['City name', 'Total value of shares', 'Tax rate', 'Interest rate'], answer: 1 },
  { q: 'What is a limit order?', options: ['Buy at market price', 'Buy at specific price', 'Sell immediately', 'Cancel order'], answer: 1 },
  { q: 'What is slippage?', options: ['Falling down', 'Price difference execution', 'A candlestick', 'A strategy'], answer: 1 },
  { q: 'What is a trading journal?', options: ['A newspaper', 'Record of trades', 'A magazine', 'A broker'], answer: 1 },
  { q: 'What is the risk-reward ratio?', options: ['Always 1:1', 'Potential profit vs loss', 'Win rate', 'Leverage ratio'], answer: 1 },
  { q: 'What is scalping?', options: ['Hair care', 'Quick short trades', 'Long-term investing', 'Arbitrage'], answer: 1 },
  { q: 'What is emotional trading?', options: ['Good practice', 'Trading based on feelings', 'Algorithmic trading', 'Professional approach'], answer: 1 },
];

const ExamPage = () => {
  const { progress, setExamScore } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const locked = progress.phase < 2 && !progress.examPassed;

  const handleAnswer = (qIndex: number, optIndex: number) => {
    if (submitted) return;
    setAnswers({ ...answers, [qIndex]: optIndex });
  };

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });
    const pct = (correct / questions.length) * 100;
    setScore(pct);
    setExamScore(pct);
    setSubmitted(true);
  };

  if (locked) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="glass-card p-8 text-center max-w-md">
          <XCircle size={48} className="mx-auto mb-4 text-muted-foreground" />
          <h2 className="font-display text-2xl font-bold mb-2">Exam Locked</h2>
          <p className="text-sm text-muted-foreground">Complete all learning modules and videos first.</p>
        </div>
      </div>
    );
  }

  if (progress.examPassed && !submitted) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="glass-card p-8 text-center max-w-md">
          <CheckCircle size={48} className="mx-auto mb-4 text-success" />
          <h2 className="font-display text-2xl font-bold mb-2">Exam Passed!</h2>
          <p className="text-sm text-muted-foreground">Score: {progress.examScore}%. You can proceed to Demo Trading.</p>
          <a href="/trading" className="glow-button inline-block mt-4">Go to Trading</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <ClipboardCheck size={32} />
            <h1 className="font-display text-3xl sm:text-4xl font-bold">Evaluation Exam</h1>
          </div>

          {submitted ? (
            <div className="glass-card p-8 text-center">
              {score >= 85 ? (
                <>
                  <CheckCircle size={64} className="mx-auto mb-4 text-success" />
                  <h2 className="font-display text-3xl font-bold mb-2">Congratulations!</h2>
                  <p className="text-lg text-muted-foreground mb-2">You scored {score}%</p>
                  <p className="text-sm text-muted-foreground mb-6">You've unlocked the Demo Trading phase.</p>
                  <a href="/trading" className="glow-button inline-block">Start Demo Trading</a>
                </>
              ) : (
                <>
                  <XCircle size={64} className="mx-auto mb-4 text-destructive" />
                  <h2 className="font-display text-3xl font-bold mb-2">Not Passed</h2>
                  <p className="text-lg text-muted-foreground mb-2">You scored {score}%</p>
                  <p className="text-sm text-muted-foreground">You need at least 85% to pass. Review the modules and try again.</p>
                </>
              )}
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-8">
                Answer all 20 questions. You need at least 85% to pass. ({Object.keys(answers).length}/20 answered)
              </p>

              <div className="space-y-6">
                {questions.map((q, i) => (
                  <div key={i} className="glass-card p-6">
                    <p className="text-sm font-medium mb-3">
                      <span className="text-muted-foreground mr-2">{i + 1}.</span>
                      {q.q}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, j) => (
                        <button
                          key={j}
                          onClick={() => handleAnswer(i, j)}
                          className={`text-left px-4 py-3 rounded-lg text-sm transition-colors border ${
                            answers[i] === j
                              ? 'bg-foreground text-background border-foreground'
                              : 'bg-secondary border-border hover:bg-accent'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: Object.keys(answers).length === 20 ? 1.01 : 1 }}
                whileTap={{ scale: Object.keys(answers).length === 20 ? 0.99 : 1 }}
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < 20}
                className={`glow-button w-full mt-8 text-center ${Object.keys(answers).length < 20 ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                Submit Exam
              </motion.button>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ExamPage;
