import { useProgress } from '@/contexts/ProgressContext';
import { motion } from 'framer-motion';
import { BarChart3, BookOpen, ClipboardCheck, TrendingUp, Users, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { progress } = useProgress();

  const phaseLabels = ['Learning', 'Evaluation', 'Demo Trading', 'Live Interview'];
  const phaseIcons = [BookOpen, ClipboardCheck, TrendingUp, Users];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground mb-8">Track your journey to funded trading.</p>

          {/* Phase Progress */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {phaseLabels.map((label, i) => {
              const Icon = phaseIcons[i];
              const isActive = progress.phase === i + 1;
              const isDone = progress.phase > i + 1;
              return (
                <div key={label} className={`glass-card p-5 ${isActive ? 'ring-1 ring-foreground/20' : ''}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <Icon size={18} className={isDone ? 'text-success' : isActive ? 'text-foreground' : 'text-muted-foreground'} />
                    {isDone ? <CheckCircle size={14} className="text-success" /> : isActive ? <Clock size={14} className="text-foreground" /> : <span className="text-xs text-muted-foreground">Locked</span>}
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">Phase {i + 1}</p>
                  <p className={`font-display font-semibold text-sm ${isDone ? 'text-success' : isActive ? 'text-foreground' : 'text-muted-foreground'}`}>{label}</p>
                </div>
              );
            })}
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={20} />
                <h3 className="font-display font-semibold">Learning Progress</h3>
              </div>
              <p className="text-3xl font-display font-bold mb-1">{progress.modulesCompleted.length}/5</p>
              <p className="text-sm text-muted-foreground">Modules completed</p>
              <p className="text-sm text-muted-foreground">{Object.keys(progress.videosWatched).length}/5 videos watched</p>
              <Link to="/learning" className="inline-block mt-4 text-sm underline underline-offset-4 hover:text-muted-foreground transition-colors">
                Continue Learning →
              </Link>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <ClipboardCheck size={20} />
                <h3 className="font-display font-semibold">Exam Result</h3>
              </div>
              {progress.examScore !== null ? (
                <>
                  <p className={`text-3xl font-display font-bold mb-1 ${progress.examPassed ? 'text-success' : 'text-destructive'}`}>
                    {progress.examScore}%
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {progress.examPassed ? 'Passed ✓' : 'Failed — 85% required'}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-3xl font-display font-bold mb-1 text-muted-foreground">—</p>
                  <p className="text-sm text-muted-foreground">Not attempted yet</p>
                </>
              )}
              <Link to="/exam" className="inline-block mt-4 text-sm underline underline-offset-4 hover:text-muted-foreground transition-colors">
                {progress.examPassed ? 'View Exam →' : 'Take Exam →'}
              </Link>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={20} />
                <h3 className="font-display font-semibold">Trading Progress</h3>
              </div>
              <p className={`text-3xl font-display font-bold mb-1 ${progress.tradingProfit >= 0 ? 'text-success' : 'text-destructive'}`}>
                {progress.tradingProfit >= 0 ? '+' : ''}{progress.tradingProfit.toFixed(1)}%
              </p>
              <p className="text-sm text-muted-foreground">Target: 15% profit</p>
              <Link to="/trading" className="inline-block mt-4 text-sm underline underline-offset-4 hover:text-muted-foreground transition-colors">
                Open Trading →
              </Link>
            </div>
          </div>

          {/* Status */}
          <div className="glass-card p-6">
            <h3 className="font-display text-xl font-semibold mb-4">Current Status</h3>
            {progress.phase >= 4 ? (
              <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary">
                <CheckCircle size={24} className="text-success" />
                <div>
                  <p className="font-semibold">Eligible for Live Interview</p>
                  <p className="text-sm text-muted-foreground">Congratulations! You've completed all phases. Our team will contact you for the final interview.</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary">
                <Clock size={24} className="text-muted-foreground" />
                <div>
                  <p className="font-semibold">Phase {progress.phase}: {phaseLabels[progress.phase - 1]}</p>
                  <p className="text-sm text-muted-foreground">Complete the current phase to advance.</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
