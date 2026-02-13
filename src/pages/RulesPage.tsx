import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgress } from '@/contexts/ProgressContext';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle } from 'lucide-react';

const rules = [
  'Only one Gmail ID per registration. Multiple accounts are not allowed.',
  'Aadhaar-linked verification is required (KYC verification will be conducted).',
  'If a candidate fails the evaluation, a temporary ban of 6 months will be applied.',
  'Gambling behavior (no stop-loss, reckless position sizing) will result in immediate disqualification.',
  'Maximum allowed loss during Demo Trading is 10% of account balance.',
  'Minimum profit target during Demo Trading is 15% of account balance.',
  'All modules and videos must be completed before accessing the exam.',
  'A minimum score of 85% is required to pass the evaluation exam.',
  'After clearing all phases, a live interview with professionals will be conducted.',
  'Profit split after funding: 70% to trader, 30% to platform.',
  'Withdrawals are processed every 14 days.',
  'Any form of cheating or manipulation will result in permanent ban.',
];

const RulesPage = () => {
  const [agreed, setAgreed] = useState(false);
  const { progress, acceptRules } = useProgress();
  const navigate = useNavigate();

  const handleAgree = () => {
    acceptRules();
    navigate('/learning');
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <Shield size={32} />
            <h1 className="font-display text-3xl sm:text-4xl font-bold">Rules & Regulations</h1>
          </div>

          <div className="glass-card p-6 sm:p-8 mb-6">
            <div className="flex items-start gap-3 mb-6 p-4 rounded-lg bg-secondary">
              <AlertTriangle size={20} className="text-warning mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Please read all rules carefully before proceeding. Violation of any rule may result in suspension or permanent ban from the platform.
              </p>
            </div>

            <ul className="space-y-4">
              {rules.map((rule, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="text-xs font-mono text-muted-foreground mt-0.5 w-6 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-muted-foreground">{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {progress.rulesAccepted ? (
            <div className="glass-card p-4 flex items-center gap-3">
              <CheckCircle size={20} className="text-success" />
              <span className="text-sm">You have already accepted the rules.</span>
            </div>
          ) : (
            <div className="glass-card p-6">
              <label className="flex items-start gap-3 cursor-pointer mb-4">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 accent-foreground"
                />
                <span className="text-sm text-muted-foreground">
                  I have read and agree to all the rules and regulations of SkillX. I understand that any violation may result in suspension.
                </span>
              </label>
              <motion.button
                whileHover={{ scale: agreed ? 1.01 : 1 }}
                whileTap={{ scale: agreed ? 0.99 : 1 }}
                onClick={handleAgree}
                disabled={!agreed}
                className={`glow-button w-full text-center ${!agreed ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                I Agree — Continue to Learning
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default RulesPage;
