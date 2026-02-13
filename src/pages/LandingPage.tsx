import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { BookOpen, ClipboardCheck, TrendingUp, Users, ArrowRight, Shield, Wallet, Clock } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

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
  const heroRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const bgX = useTransform(springX, [-1, 1], [-12, 12]);
  const bgY = useTransform(springY, [-1, 1], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  // Mini chart path
  const chartPath = "M0,40 L15,35 L30,38 L45,25 L60,28 L75,15 L90,20 L105,10 L120,18 L135,8 L150,12";
  const candlestickLines = [
    "M20,80 L20,20", "M50,70 L50,30", "M80,75 L80,25", "M110,65 L110,35", "M140,60 L140,20",
    "M170,70 L170,28", "M200,55 L200,15", "M230,68 L230,30", "M260,50 L260,22",
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden"
      >
        {/* Vignette */}
        <div className="absolute inset-0 pointer-events-none z-20" style={{ boxShadow: 'inset 0 0 150px 60px hsl(0 0% 0%)' }} />

        {/* Parallax background layer */}
        <motion.div className="absolute inset-0 pointer-events-none" style={{ x: bgX, y: bgY }}>
          {/* Original radial glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.03]" style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }} />

          {/* Headline glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] rounded-full opacity-[0.06]" style={{ background: 'radial-gradient(ellipse, white 0%, transparent 70%)', filter: 'blur(40px)' }} />

          {/* Floating candlestick silhouettes */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.06]" preserveAspectRatio="none">
            {candlestickLines.map((d, i) => (
              <g key={i} transform={`translate(${100 + i * 40}, ${150 + (i % 3) * 60})`}>
                <line x1="0" y1="0" x2="0" y2={30 + (i % 4) * 10} stroke="white" strokeWidth="1" />
                <rect x="-4" y={8 + (i % 3) * 4} width="8" height={14 + (i % 2) * 6} fill="none" stroke="white" strokeWidth="0.5" />
              </g>
            ))}
            {/* Abstract graph lines */}
            <path d="M0,400 Q200,350 400,380 T800,340 T1200,360 T1600,320" fill="none" stroke="white" strokeWidth="0.5" opacity="0.5" />
            <path d="M0,500 Q300,460 500,490 T900,440 T1400,470" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3" />
          </svg>
        </motion.div>

        {/* Stats card - left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute left-[5%] top-1/2 -translate-y-1/2 hidden lg:block z-10"
          style={{ filter: 'blur(0.5px)' }}
        >
          <div className="glass-card p-4 w-52 space-y-2.5 opacity-60 hover:opacity-80 transition-opacity duration-500 group">
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: 'linear-gradient(135deg, hsla(0,0%,100%,0.04) 0%, transparent 50%, hsla(0,0%,100%,0.02) 100%)' }} />
            <p className="text-[10px] font-medium text-muted-foreground tracking-wider uppercase">Progress Overview</p>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-muted-foreground">Phase 1: Learning</span>
                <span className="text-[10px] text-foreground font-medium">Complete</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-muted-foreground">Exam</span>
                <span className="text-[10px] text-foreground font-medium">88% – Passed</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-muted-foreground">Demo P&L</span>
                <span className="text-[10px] text-foreground font-medium">+12.4%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mini chart card - right */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute right-[5%] top-1/2 -translate-y-1/2 hidden lg:block z-10"
        >
          <div className="glass-card p-4 w-48 opacity-60 hover:opacity-80 transition-opacity duration-500 group">
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: 'linear-gradient(225deg, hsla(0,0%,100%,0.04) 0%, transparent 50%, hsla(0,0%,100%,0.02) 100%)' }} />
            <p className="text-[10px] font-medium text-muted-foreground tracking-wider uppercase mb-3">Performance</p>
            <svg viewBox="0 0 150 50" className="w-full h-auto">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="white" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={chartPath + " L150,50 L0,50 Z"} fill="url(#chartGrad)" />
              <path d={chartPath} fill="none" stroke="white" strokeWidth="1.5" opacity="0.5" />
              <circle cx="135" cy="8" r="2" fill="white" opacity="0.6" />
            </svg>
            <div className="flex justify-between mt-2">
              <span className="text-[10px] text-muted-foreground">30d</span>
              <span className="text-[10px] text-foreground font-medium">+15.2%</span>
            </div>
          </div>
        </motion.div>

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
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px hsla(0,0%,100%,0.15), 0 0 60px hsla(0,0%,100%,0.05)' }}
                whileTap={{ scale: 0.97 }}
                className="glow-button text-base px-8 py-4 flex items-center gap-2"
              >
                Get Started <ArrowRight size={18} />
              </motion.button>
            </Link>
            <a href="#phases">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 25px hsla(0,0%,100%,0.1)' }}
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
