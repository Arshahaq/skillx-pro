import { useState } from 'react';
import { useProgress } from '@/contexts/ProgressContext';
import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const TradingPage = () => {
  const { progress, updateTradingProfit, startTrading } = useProgress();
  const [profit, setProfit] = useState(progress.tradingProfit);
  const [hasStopLoss, setHasStopLoss] = useState(true);
  const [warning, setWarning] = useState('');

  const locked = progress.phase < 3;

  if (locked) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="glass-card p-8 text-center max-w-md">
          <XCircle size={48} className="mx-auto mb-4 text-muted-foreground" />
          <h2 className="font-display text-2xl font-bold mb-2">Trading Locked</h2>
          <p className="text-sm text-muted-foreground">Pass the evaluation exam with 85% or higher first.</p>
        </div>
      </div>
    );
  }

  if (progress.tradingProfit >= 15) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="glass-card p-8 text-center max-w-md">
          <CheckCircle size={64} className="mx-auto mb-4 text-success" />
          <h2 className="font-display text-3xl font-bold mb-2">Target Achieved!</h2>
          <p className="text-lg text-muted-foreground mb-2">You've reached {progress.tradingProfit.toFixed(1)}% profit.</p>
          <p className="text-sm text-muted-foreground mb-4">You are now eligible for the Live Interview phase.</p>
          <a href="/progress" className="glow-button inline-block">View Progress</a>
        </div>
      </div>
    );
  }

  const simulateTrade = (direction: 'profit' | 'loss') => {
    if (!hasStopLoss) {
      setWarning('⚠️ Gambling behavior detected! You must use a stop-loss on every trade.');
      return;
    }
    setWarning('');

    const change = direction === 'profit'
      ? Math.random() * 3 + 0.5
      : -(Math.random() * 2 + 0.3);
    
    const newProfit = Math.max(-10, profit + change);
    
    if (newProfit <= -10) {
      setWarning('❌ Max loss of 10% reached. Account blown. Please reset and try again.');
      setProfit(-10);
      updateTradingProfit(-10);
      return;
    }

    setProfit(newProfit);
    updateTradingProfit(newProfit);
    
    if (!progress.tradingStarted) startTrading();
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp size={32} />
            <h1 className="font-display text-3xl sm:text-4xl font-bold">Demo Trading</h1>
          </div>

          {/* TradingView Chart */}
          <div className="glass-card overflow-hidden mb-6">
            <div className="aspect-[16/9]">
              <iframe
                src="https://s.tradingview.com/widgetembed/?frameElementId=tradingview_widget&symbol=NASDAQ%3AAAPL&interval=D&hidesidetoolbar=0&symboledit=1&saveimage=1&toolbarbg=000000&studies=%5B%5D&theme=dark&style=1&timezone=Etc%2FUTC"
                style={{ width: '100%', height: '100%' }}
                frameBorder="0"
                allowTransparency
                allowFullScreen
                title="TradingView Chart"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Current P&L</p>
              <p className={`font-display text-2xl font-bold ${profit >= 0 ? 'text-success' : 'text-destructive'}`}>
                {profit >= 0 ? '+' : ''}{profit.toFixed(1)}%
              </p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Target</p>
              <p className="font-display text-2xl font-bold">15.0%</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Max Loss</p>
              <p className="font-display text-2xl font-bold text-destructive">-10.0%</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Progress</p>
              <p className="font-display text-2xl font-bold">{Math.max(0, (profit / 15) * 100).toFixed(0)}%</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="glass-card p-4 mb-6">
            <div className="flex justify-between text-xs text-muted-foreground mb-2">
              <span>-10% (Max Loss)</span>
              <span>0%</span>
              <span>+15% (Target)</span>
            </div>
            <div className="relative w-full h-3 rounded-full bg-secondary">
              <div
                className="absolute top-0 h-3 rounded-full transition-all duration-300"
                style={{
                  left: '40%',
                  width: `${Math.max(0, Math.min(60, ((profit + 10) / 25) * 60))}%`,
                  background: profit >= 0 ? 'hsl(var(--success))' : 'hsl(var(--destructive))',
                }}
              />
              {/* Zero marker */}
              <div className="absolute top-0 left-[40%] w-0.5 h-3 bg-muted-foreground" />
            </div>
          </div>

          {/* Controls */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasStopLoss}
                  onChange={(e) => setHasStopLoss(e.target.checked)}
                  className="accent-foreground"
                />
                <span className="text-sm">Stop-Loss Enabled</span>
              </label>
            </div>

            {warning && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary mb-4">
                <AlertTriangle size={16} className="text-warning flex-shrink-0" />
                <p className="text-sm text-muted-foreground">{warning}</p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => simulateTrade('profit')}
                className="flex-1 py-3 rounded-lg bg-success font-semibold text-sm text-success-foreground hover:opacity-90 transition-opacity"
              >
                Simulate Buy (Long)
              </button>
              <button
                onClick={() => simulateTrade('loss')}
                className="flex-1 py-3 rounded-lg bg-destructive font-semibold text-sm text-destructive-foreground hover:opacity-90 transition-opacity"
              >
                Simulate Sell (Short)
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TradingPage;
