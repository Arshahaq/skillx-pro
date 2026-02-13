import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ClipboardCheck, TrendingUp, Users, ArrowRight, Shield, Wallet, Clock } from 'lucide-react';

const phases = [
  {
    number: '01',
    title: 'Learning Phase',
    description: 'Complete all educational modules and video content to build your trading foundation.',
    icon: BookOpen,
    details: ['5 comprehensive modules', 'Video tutorials', 'Track your progress', 'Learn risk management'],
  },
  {
    number: '02',
    title: 'Evaluation Phase',
    description: 'Prove your knowledge with a 20-question assessment. Minimum 85% to advance.',
    icon: ClipboardCheck,
    details: ['20 MCQ questions', '85% pass threshold', 'Instant results', 'Retry available'],
  },
  {
    number: '03',
    title: 'Demo Trading Phase',
    description: 'Trade on a simulated account. Hit 15% profit with proper risk management to qualify.',
    icon: TrendingUp,
    details: ['Simulated trading', '15% profit target', '10% max drawdown', 'No gambling behavior'],
  },
];

const features = [
  { icon: Shield, title: 'Risk Management', desc: 'Max 10% loss limit with behavior monitoring' },
  { icon: Wallet, title: '70/30 Profit Split', desc: 'Keep 70% of your profits after funding' },
  { icon: Clock, title: 'Bi-Weekly Payouts', desc: 'Withdrawals every 14 days' },
  { icon: Users, title: 'Live Interview', desc: 'Final evaluation by professional traders' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.5 } }),
};

const LandingPage = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.03]" style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground tracking-widest uppercase"
          >
            Prop Trading Education Platform
          </motion.div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6">
            Trade Smarter.<br />
            <span className="text-gradient">Get Funded.</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Master the markets through structured learning, prove your skills, and earn a fully funded trading account.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="glow-button text-base px-8 py-4 flex items-center gap-2"
              >
                Get Started <ArrowRight size={18} />
              </motion.button>
            </Link>
            <a href="#phases">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-lg border border-border text-foreground font-semibold hover:bg-secondary transition-colors"
              >
                How It Works
              </motion.button>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Phases */}
      <section id="phases" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-4xl sm:text-5xl font-bold mb-4">
              Three Phases to Funding
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground text-lg max-w-xl mx-auto">
              A structured path from learning to earning. Complete each phase to unlock the next.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i + 1}
                className="glass-card-hover p-8 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl font-display font-bold text-muted-foreground">{phase.number}</span>
                  <phase.icon className="text-foreground" size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">{phase.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 flex-1">{phase.description}</p>
                <ul className="space-y-2">
                  {phase.details.map((d) => (
                    <li key={d} className="text-xs text-muted-foreground flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-foreground" />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Phase + Features */}
      <section className="py-24 px-4 section-fade">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-4xl sm:text-5xl font-bold mb-4">
              After You Qualify
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground text-lg max-w-xl mx-auto">
              Clear all phases and receive a real funded trading account with profit sharing.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-6 text-center"
              >
                <f.icon className="mx-auto mb-4 text-muted-foreground" size={28} />
                <h4 className="font-display font-semibold mb-1">{f.title}</h4>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="font-display text-lg font-bold">Skill<span className="text-muted-foreground">X</span></span>
          <p className="text-xs text-muted-foreground">© 2026 SkillX. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
