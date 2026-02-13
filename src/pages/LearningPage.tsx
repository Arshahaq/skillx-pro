import { useProgress } from '@/contexts/ProgressContext';
import { motion } from 'framer-motion';
import { Play, CheckCircle, Lock, BookOpen } from 'lucide-react';

const modules = [
  { id: 1, title: 'Introduction to Trading', description: 'Learn the basics of financial markets and trading instruments.', videoId: 'dQw4w9WgXcQ' },
  { id: 2, title: 'Technical Analysis', description: 'Master chart patterns, indicators, and price action strategies.', videoId: 'dQw4w9WgXcQ' },
  { id: 3, title: 'Risk Management', description: 'Understand position sizing, stop-losses, and risk-reward ratios.', videoId: 'dQw4w9WgXcQ' },
  { id: 4, title: 'Trading Psychology', description: 'Control emotions, manage stress, and develop discipline.', videoId: 'dQw4w9WgXcQ' },
  { id: 5, title: 'Strategy Development', description: 'Build and backtest your own trading strategies.', videoId: 'dQw4w9WgXcQ' },
];

const LearningPage = () => {
  const { progress, completeModule, watchVideo } = useProgress();
  const allComplete = progress.modulesCompleted.length >= 5 && Object.keys(progress.videosWatched).length >= 5;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <BookOpen size={32} />
              <h1 className="font-display text-3xl sm:text-4xl font-bold">Learning Modules</h1>
            </div>
            <span className="text-sm text-muted-foreground">
              {progress.modulesCompleted.length}/5 completed
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2 rounded-full bg-secondary mb-10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(progress.modulesCompleted.length / 5) * 100}%` }}
              className="h-full rounded-full bg-foreground"
              transition={{ duration: 0.5 }}
            />
          </div>

          <div className="space-y-6">
            {modules.map((mod) => {
              const isCompleted = progress.modulesCompleted.includes(mod.id);
              const isWatched = progress.videosWatched[mod.id];

              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: mod.id * 0.1 }}
                  className="glass-card-hover p-6"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-muted-foreground">Module {String(mod.id).padStart(2, '0')}</span>
                        {isCompleted && <CheckCircle size={14} className="text-success" />}
                      </div>
                      <h3 className="font-display text-lg font-semibold">{mod.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{mod.description}</p>
                    </div>
                  </div>

                  {/* Video embed */}
                  <div className="aspect-video rounded-lg overflow-hidden bg-secondary mb-4">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${mod.videoId}`}
                      title={mod.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    {!isWatched && (
                      <button
                        onClick={() => watchVideo(mod.id)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-sm font-medium hover:bg-accent transition-colors"
                      >
                        <Play size={14} /> Mark as Watched
                      </button>
                    )}
                    {!isCompleted && (
                      <button
                        onClick={() => completeModule(mod.id)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-sm font-medium hover:bg-accent transition-colors"
                      >
                        <CheckCircle size={14} /> Complete Module
                      </button>
                    )}
                    {isCompleted && isWatched && (
                      <span className="text-xs text-success flex items-center gap-1">
                        <CheckCircle size={14} /> Completed
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {allComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 glass-card p-6 text-center"
            >
              <CheckCircle size={32} className="mx-auto mb-3 text-success" />
              <h3 className="font-display text-xl font-semibold mb-2">All Modules Complete!</h3>
              <p className="text-sm text-muted-foreground mb-4">You can now proceed to the evaluation exam.</p>
              <a href="/exam" className="glow-button inline-block">Go to Exam</a>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default LearningPage;
