import { useProgress } from '@/contexts/ProgressContext';
import { motion } from 'framer-motion';
import { BarChart3, CheckCircle, XCircle, Clock } from 'lucide-react';

const ProgressPage = () => {
  const { progress } = useProgress();

  const steps = [
    { label: 'Rules Accepted', done: progress.rulesAccepted },
    { label: 'Modules Completed (5/5)', done: progress.modulesCompleted.length >= 5 },
    { label: 'Videos Watched (5/5)', done: Object.keys(progress.videosWatched).length >= 5 },
    { label: 'Exam Passed (≥85%)', done: progress.examPassed, detail: progress.examScore !== null ? `Score: ${progress.examScore}%` : undefined },
    { label: 'Demo Trading Target (15%)', done: progress.tradingProfit >= 15, detail: `Current: ${progress.tradingProfit.toFixed(1)}%` },
    { label: 'Live Interview', done: false, detail: progress.phase >= 4 ? 'Eligible' : 'Locked' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <BarChart3 size={32} />
            <h1 className="font-display text-3xl sm:text-4xl font-bold">Progress Tracking</h1>
          </div>

          <div className="glass-card p-6 sm:p-8">
            <div className="space-y-0">
              {steps.map((step, i) => (
                <div key={step.label} className="flex gap-4">
                  {/* Line */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? 'bg-success' : 'bg-secondary'}`}>
                      {step.done ? <CheckCircle size={16} className="text-success-foreground" /> : <Clock size={16} className="text-muted-foreground" />}
                    </div>
                    {i < steps.length - 1 && (
                      <div className={`w-0.5 h-12 ${step.done ? 'bg-success/50' : 'bg-border'}`} />
                    )}
                  </div>
                  <div className="pt-1">
                    <p className={`font-medium text-sm ${step.done ? 'text-foreground' : 'text-muted-foreground'}`}>{step.label}</p>
                    {step.detail && <p className="text-xs text-muted-foreground mt-0.5">{step.detail}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {progress.phase >= 4 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 glass-card p-6 text-center"
            >
              <CheckCircle size={48} className="mx-auto mb-4 text-success" />
              <h2 className="font-display text-2xl font-bold mb-2">All Phases Complete!</h2>
              <p className="text-sm text-muted-foreground mb-2">You are eligible for the Live Interview.</p>
              <p className="text-sm text-muted-foreground">After clearing the interview, you will receive:</p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                <li>• A real funded trading account</li>
                <li>• 70% profit split</li>
                <li>• Bi-weekly withdrawals</li>
              </ul>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ProgressPage;
