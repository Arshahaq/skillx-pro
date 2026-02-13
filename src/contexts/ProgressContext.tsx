import React, { createContext, useContext, useState } from 'react';

interface ProgressData {
  modulesCompleted: number[];
  videosWatched: Record<number, boolean>;
  examScore: number | null;
  examPassed: boolean;
  tradingProfit: number;
  tradingStarted: boolean;
  rulesAccepted: boolean;
  phase: number; // 1=learning, 2=exam, 3=trading, 4=interview
}

interface ProgressContextType {
  progress: ProgressData;
  completeModule: (id: number) => void;
  watchVideo: (moduleId: number) => void;
  setExamScore: (score: number) => void;
  updateTradingProfit: (profit: number) => void;
  startTrading: () => void;
  acceptRules: () => void;
  resetProgress: () => void;
}

const defaultProgress: ProgressData = {
  modulesCompleted: [],
  videosWatched: {},
  examScore: null,
  examPassed: false,
  tradingProfit: 0,
  tradingStarted: false,
  rulesAccepted: false,
  phase: 1,
};

const ProgressContext = createContext<ProgressContextType | null>(null);

export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
};

const TOTAL_MODULES = 5;

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressData>(() => {
    const stored = localStorage.getItem('skillx_progress');
    return stored ? JSON.parse(stored) : defaultProgress;
  });

  const save = (data: ProgressData) => {
    setProgress(data);
    localStorage.setItem('skillx_progress', JSON.stringify(data));
  };

  const completeModule = (id: number) => {
    const updated = { ...progress, modulesCompleted: [...new Set([...progress.modulesCompleted, id])] };
    if (updated.modulesCompleted.length >= TOTAL_MODULES && Object.keys(updated.videosWatched).length >= TOTAL_MODULES) {
      updated.phase = Math.max(updated.phase, 2);
    }
    save(updated);
  };

  const watchVideo = (moduleId: number) => {
    const updated = { ...progress, videosWatched: { ...progress.videosWatched, [moduleId]: true } };
    if (updated.modulesCompleted.length >= TOTAL_MODULES && Object.keys(updated.videosWatched).length >= TOTAL_MODULES) {
      updated.phase = Math.max(updated.phase, 2);
    }
    save(updated);
  };

  const setExamScore = (score: number) => {
    const passed = score >= 85;
    const updated = { ...progress, examScore: score, examPassed: passed };
    if (passed) updated.phase = Math.max(updated.phase, 3);
    save(updated);
  };

  const updateTradingProfit = (profit: number) => {
    const updated = { ...progress, tradingProfit: profit };
    if (profit >= 15) updated.phase = 4;
    save(updated);
  };

  const startTrading = () => save({ ...progress, tradingStarted: true });
  const acceptRules = () => save({ ...progress, rulesAccepted: true });
  const resetProgress = () => save(defaultProgress);

  return (
    <ProgressContext.Provider value={{ progress, completeModule, watchVideo, setExamScore, updateTradingProfit, startTrading, acceptRules, resetProgress }}>
      {children}
    </ProgressContext.Provider>
  );
};
