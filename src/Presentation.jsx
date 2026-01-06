import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  Layers,
  Zap,
  Eye,
  GitBranch,
  Target,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ArrowRight,
  Feather,
  MessageSquare,
  Shuffle,
  TrendingUp,
  CheckSquare
} from 'lucide-react';

// --- CONTENT DATA ---
const slides = [
  {
    id: 'intro',
    layout: 'hero',
    title: "Product & Engineering Strategy",
    subtitle: "Current Phase: Early-Stage Startup",
    content: "Speed-to-value over perfection.",
    icon: Layers
  },
  {
    id: 'context',
    layout: 'split',
    title: "Current Reality & Context",
    left: {
      title: "Where We Are",
      points: [
        "Stage: Early-stage startup",
        "Users: ~200 Companies",
        "Goal: Revenue Enablement",
        "State: Not yet profitable"
      ]
    },
    right: {
      title: "The Core Challenge",
      content: "We are building new products while maintaining a legacy system with high uncertainty. This requires speed and discipline, not perfection.",
      highlight: true
    }
  },
  {
    id: 'strategy',
    layout: 'grid-cards',
    title: "Our Umbrella Strategy",
    subtitle: "We build foundations, not monuments.",
    cards: [
      {
        icon: Zap,
        title: "Optimize For",
        list: ["Fast MVP Delivery", "Core User Workflows", "Learning & Validation", "Critical Path Stability"],
        variant: "success"
      },
      {
        icon: XCircle,
        title: "Intentionally Defer",
        list: ["Perfect UX", "Full Edge Cases", "Advanced Customization", "Complex UI Patterns"],
        variant: "danger"
      }
    ]
  },
  {
    id: 'values',
    layout: 'values-3d',
    title: "Our 4 Core Working Values",
    subtitle: "These are decision filters, not slogans.",
    values: [
      { title: "Simplicity & Efficiency", desc: "The simplest solution that delivers value wins.", icon: CheckCircle },
      { title: "Transparency", desc: "No hidden decisions. No silent assumptions.", icon: Eye },
      { title: "Flexibility", desc: "Strong direction, flexible execution.", icon: GitBranch },
      { title: "Value Focus", desc: "If it doesn't move the needle, it waits.", icon: Target }
    ]
  },
  {
    id: 'value-1',
    layout: 'value-detail',
    theme: 'blue',
    icon: Feather,
    title: "1. Simplicity & Efficiency",
    quote: "The simplest solution that delivers value wins.",
    definition: "We intentionally choose simple solutions over 'perfect' ones. Simplicity is not laziness; it is a deliberate decision to reduce scope and time-to-value.",
    examples: [
      { text: "Build a 'Submit-Only' flow instead of full Edit/Undo capabilities for MVP", type: 'do' },
      { text: "Use standard Design System tables instead of custom complex cards", type: 'do' },
      { text: "Support the 80% use case first, not every edge case", type: 'do' }
    ]
  },
  {
    id: 'value-2',
    layout: 'value-detail',
    theme: 'green',
    icon: MessageSquare,
    title: "2. Transparency",
    quote: "No hidden decisions. No silent assumptions.",
    definition: "Transparency isn't just about being nice. It's about making trade-offs visible. Decisions are explained, not just announced.",
    examples: [
      { text: "Explain WHY a feature is de-scoped, don't just delete the ticket", type: 'do' },
      { text: "Raise technical risks during discovery, not the night before release", type: 'do' },
      { text: "Disagreement is allowed; silence is not", type: 'do' }
    ]
  },
  {
    id: 'value-3',
    layout: 'value-detail',
    theme: 'amber',
    icon: Shuffle,
    title: "3. Flexibility",
    quote: "Strong direction, flexible execution.",
    definition: "Plans are tools, not contracts. We adapt how we build without changing what we aim to achieve. We prefer reversible decisions.",
    examples: [
      { text: "Ship a temporary workaround behind a feature flag for Sales", type: 'do' },
      { text: "Split a big feature into two phases to unblock a release", type: 'do' },
      { text: "Don't block value just to protect a 'process'", type: 'do' }
    ]
  },
  {
    id: 'value-4',
    layout: 'value-detail',
    theme: 'rose',
    icon: TrendingUp,
    title: "4. Value Focus",
    quote: "If it doesn't move the needle, it waits.",
    definition: "We avoid building features just because they are 'nice to have' or look impressive. If it doesn't help a user complete a task or generate revenue, it is deferred.",
    examples: [
      { text: "Core workflows > Secondary features", type: 'do' },
      { text: "Revenue enablement > Cosmetic improvements", type: 'do' },
      { text: "Learning > Perfection", type: 'do' }
    ]
  },
  {
    id: 'decision-tree',
    layout: 'flow',
    title: "How We Decide (The Framework)",
    subtitle: "Determine the origin, then apply the rule.",
    steps: [
      { type: 'Bug', rule: "Stability > Elegance", action: "If it affects core workflow/trust: Fix Immediately. Else: Defer." },
      { type: 'Sales Request', rule: "Revenue > Product-Defining", action: "Unblocks deal? Build simplest solution. Specific to one client? Temporary." },
      { type: 'New Feature', rule: "Learning > Polish", action: "Solves real problem? Build MVP (Happy Path). Needs perfection? Defer." },
      { type: 'UX/Design', rule: "Consistency > Creativity", action: "Improves speed? Accept. Just visual polish? Defer." }
    ]
  },
  {
    id: 'rule',
    layout: 'statement',
    title: "The Debate-Ending Rule",
    content: "This is a valid idea, but it's not aligned with our current phase strategy.",
    sub: "Use this to keep discussions objective and fast."
  },
  {
    id: 'triggers',
    layout: 'list-highlight',
    title: "When Does Strategy Change?",
    subtitle: "We do not change based on feelings. We change when:",
    items: [
      "1,000+ Monthly Active Users",
      "Revenue Predictability",
      "SLA Commitments",
      "Churn driven by UX gaps"
    ]
  }
];

// --- COMPONENTS ---

const Card3D = ({ title, list, variant, icon: Icon }) => {
  const styles = {
    success: {
      bg: 'bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50',
      border: 'border-emerald-300',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-green-600',
      bullet: 'bg-emerald-500'
    },
    danger: {
      bg: 'bg-gradient-to-br from-rose-50 via-red-50 to-orange-50',
      border: 'border-rose-300',
      iconBg: 'bg-gradient-to-br from-rose-500 to-red-600',
      bullet: 'bg-rose-500'
    }
  };
  const style = styles[variant];

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -6 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`p-10 rounded-3xl border-2 ${style.bg} ${style.border} shadow-xl flex flex-col`}
    >
      <div className="flex items-center gap-5 mb-8">
        <div className={`p-4 ${style.iconBg} rounded-2xl shadow-lg`}>
          <Icon size={32} className="text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
      </div>
      <ul className="space-y-5 flex-1">
        {list.map((item, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center gap-4 text-gray-700 text-lg"
          >
            <span className={`w-2.5 h-2.5 ${style.bullet} rounded-full flex-shrink-0`} />
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

const ValueCard = ({ value, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
    whileHover={{ scale: 1.02, boxShadow: "0 25px 50px rgba(59, 130, 246, 0.15)" }}
    className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-blue-300 transition-all"
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl">
        <value.icon size={28} className="text-blue-600" />
      </div>
      <h3 className="text-xl font-bold text-gray-900">{value.title}</h3>
    </div>
    <p className="text-gray-600 text-lg leading-relaxed pl-16">{value.desc}</p>
  </motion.div>
);

const FlowStep = ({ step, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
    className="flex items-center gap-5 bg-white p-4 rounded-xl shadow-md border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all flex-shrink-0"
  >
    <div className="flex-shrink-0">
      <span className="inline-block px-4 py-2 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-wider">
        {step.type}
      </span>
    </div>
    <ArrowRight size={20} className="text-blue-400 flex-shrink-0" />
    <div className="flex-grow min-w-0">
      <div className="text-xs font-bold text-blue-600 mb-1">{step.rule}</div>
      <div className="text-gray-600 text-sm">{step.action}</div>
    </div>
  </motion.div>
);

const ProgressDots = ({ current, total }) => (
  <div className="flex items-center gap-2.5">
    {Array.from({ length: total }).map((_, i) => (
      <motion.div
        key={i}
        animate={{
          scale: i === current ? 1.3 : 1,
          backgroundColor: i === current ? '#3B82F6' : i < current ? '#93C5FD' : '#E2E8F0'
        }}
        className="w-2.5 h-2.5 rounded-full"
      />
    ))}
  </div>
);

// --- MAIN PRESENTATION COMPONENT ---

const Presentation = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    if (current < slides.length - 1) {
      setDirection(1);
      setCurrent(current + 1);
    }
  };

  const prevSlide = () => {
    if (current > 0) {
      setDirection(-1);
      setCurrent(current - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [current]);

  const slide = slides[current];

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
    },
    exit: (direction) => ({
      x: direction < 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
      transition: { duration: 0.3 }
    })
  };

  const themeStyles = {
    blue: {
      bg: 'bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-50',
      text: 'text-blue-900',
      iconBg: 'bg-gradient-to-br from-blue-600 to-indigo-600',
      border: 'border-blue-300',
      accent: 'bg-blue-100 text-blue-600'
    },
    green: {
      bg: 'bg-gradient-to-br from-emerald-50 via-green-100 to-teal-50',
      text: 'text-emerald-900',
      iconBg: 'bg-gradient-to-br from-emerald-600 to-green-600',
      border: 'border-emerald-300',
      accent: 'bg-emerald-100 text-emerald-600'
    },
    amber: {
      bg: 'bg-gradient-to-br from-amber-50 via-yellow-100 to-orange-50',
      text: 'text-amber-900',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500',
      border: 'border-amber-300',
      accent: 'bg-amber-100 text-amber-600'
    },
    rose: {
      bg: 'bg-gradient-to-br from-rose-50 via-pink-100 to-red-50',
      text: 'text-rose-900',
      iconBg: 'bg-gradient-to-br from-rose-600 to-pink-600',
      border: 'border-rose-300',
      accent: 'bg-rose-100 text-rose-600'
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 flex items-center justify-center p-6 md:p-12 overflow-hidden">

      {/* Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-15%] right-[-5%] w-[700px] h-[700px] bg-blue-600 rounded-full blur-[180px] opacity-20" />
        <div className="absolute bottom-[-15%] left-[-5%] w-[600px] h-[600px] bg-purple-600 rounded-full blur-[180px] opacity-15" />
      </div>

      {/* Main Stage - 16:9 Aspect Ratio */}
      <div className="relative w-full max-w-7xl">
        <div
          className="w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden"
          style={{ aspectRatio: '16/9' }}
        >
          <div className="h-full flex flex-col">
            {/* Header - Fixed */}
            <div className="relative flex items-center px-10 py-4 bg-gradient-to-r from-slate-50 to-gray-50 border-b border-gray-200">
              <div className="flex items-center gap-2.5">
                <div className="w-3.5 h-3.5 rounded-full bg-red-400" />
                <div className="w-3.5 h-3.5 rounded-full bg-amber-400" />
                <div className="w-3.5 h-3.5 rounded-full bg-green-400" />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 font-bold text-sm tracking-[0.2em] uppercase bg-clip-text text-transparent" style={{ backgroundImage: 'radial-gradient(57.99% 100% at 50% 0%, rgb(211, 44, 0) 0%, rgb(255, 82, 26) 100%)' }}>
                Idaratech Strategy
              </div>
              <div className="ml-auto">
                <ProgressDots current={current} total={slides.length} />
              </div>
            </div>

            {/* Content Area - Animated */}
            <div className="flex-1 px-20 py-14 flex flex-col justify-center overflow-hidden relative">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="h-full flex flex-col justify-center"
                >

                {/* HERO */}
                {slide.layout === 'hero' && (
                  <div className="text-center flex flex-col items-center justify-center h-full gap-10">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      className="w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-300"
                    >
                      <slide.icon size={64} className="text-white" />
                    </motion.div>
                    <div className="space-y-5">
                      <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-6xl font-black text-slate-900 tracking-tight"
                      >
                        {slide.title}
                      </motion.h1>
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-2xl text-blue-600 font-semibold"
                      >
                        {slide.subtitle}
                      </motion.p>
                    </div>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.4 }}
                      className="w-28 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                    />
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-gray-400 text-lg"
                    >
                      Press <kbd className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-mono mx-1">Arrow Keys</kbd> or <kbd className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-mono mx-1">Space</kbd> to navigate
                    </motion.p>
                  </div>
                )}

                {/* SPLIT */}
                {slide.layout === 'split' && (
                  <div className="grid lg:grid-cols-2 gap-16 items-center h-full px-4">
                    <div className="space-y-10">
                      <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-5xl font-bold text-slate-800"
                      >
                        {slide.left.title}
                      </motion.h2>
                      <ul className="space-y-6">
                        {slide.left.points.map((p, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-5 text-xl text-gray-600"
                          >
                            <div className="p-2 bg-blue-100 rounded-full flex-shrink-0">
                              <CheckCircle size={24} className="text-blue-600" />
                            </div>
                            {p}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-12 rounded-3xl text-white shadow-2xl relative overflow-hidden h-full flex flex-col justify-center"
                    >
                      <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500 blur-[100px] opacity-30" />
                      <h3 className="text-3xl font-bold mb-6 text-blue-300 relative">{slide.right.title}</h3>
                      <p className="text-xl leading-relaxed text-gray-300 relative">{slide.right.content}</p>
                    </motion.div>
                  </div>
                )}

                {/* GRID CARDS */}
                {slide.layout === 'grid-cards' && (
                  <div className="flex flex-col h-full">
                    <div className="text-center mb-12">
                      <motion.h2
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-bold text-slate-900 mb-4"
                      >
                        {slide.title}
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-500 text-xl"
                      >
                        {slide.subtitle}
                      </motion.p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-10 flex-1">
                      {slide.cards.map((card, i) => <Card3D key={i} {...card} />)}
                    </div>
                  </div>
                )}

                {/* VALUES */}
                {slide.layout === 'values-3d' && (
                  <div className="flex flex-col h-full">
                    <div className="mb-10">
                      <motion.h2
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-bold text-slate-900 mb-4"
                      >
                        {slide.title}
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-500 text-xl"
                      >
                        {slide.subtitle}
                      </motion.p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 flex-1">
                      {slide.values.map((v, i) => <ValueCard key={i} value={v} index={i} />)}
                    </div>
                  </div>
                )}

                {/* VALUE DETAIL */}
                {slide.layout === 'value-detail' && (
                  <div className="flex h-full gap-12">
                    {/* Left Side: Concept */}
                    <div className={`w-1/2 flex flex-col justify-center p-12 rounded-3xl ${themeStyles[slide.theme].bg} ${themeStyles[slide.theme].text}`}>
                      <motion.div
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-8 shadow-xl ${themeStyles[slide.theme].iconBg}`}
                      >
                        <slide.icon size={40} className="text-white" />
                      </motion.div>

                      <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl font-black mb-5"
                      >
                        {slide.title}
                      </motion.h2>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className={`text-xl font-medium italic opacity-80 mb-8 border-l-4 ${themeStyles[slide.theme].border} pl-5 py-2`}
                      >
                        "{slide.quote}"
                      </motion.div>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg leading-relaxed opacity-90"
                      >
                        {slide.definition}
                      </motion.p>
                    </div>

                    {/* Right Side: Examples */}
                    <div className="w-1/2 flex flex-col justify-center pl-4">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">
                        Practical Examples
                      </h3>
                      <div className="space-y-5">
                        {slide.examples.map((ex, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + (i * 0.15), type: "spring", stiffness: 200 }}
                            whileHover={{ x: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                            className="flex items-start gap-5 p-5 bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-lg transition-all"
                          >
                            <div className={`mt-0.5 p-2 rounded-xl ${themeStyles[slide.theme].accent}`}>
                              <CheckSquare size={22} />
                            </div>
                            <span className="text-gray-700 font-medium text-lg leading-relaxed">
                              {ex.text}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* FLOW */}
                {slide.layout === 'flow' && (
                  <div className="flex flex-col h-full overflow-hidden">
                    <div className="mb-6 flex-shrink-0">
                      <motion.h2
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl font-bold text-slate-900 mb-2"
                      >
                        {slide.title}
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-500"
                      >
                        {slide.subtitle}
                      </motion.p>
                    </div>
                    <div className="space-y-3 flex-1 overflow-y-auto pr-2">
                      {slide.steps.map((step, i) => <FlowStep key={i} step={step} index={i} />)}
                    </div>
                  </div>
                )}

                {/* STATEMENT */}
                {slide.layout === 'statement' && (
                  <div className="flex flex-col items-center justify-center h-full text-center px-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="mb-12 p-6 bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl shadow-lg"
                    >
                      <AlertTriangle size={64} className="text-amber-600" />
                    </motion.div>
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-5xl font-black text-slate-900 leading-tight mb-12 max-w-4xl"
                    >
                      "{slide.content}"
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-xl text-gray-500 bg-gray-100 px-10 py-4 rounded-full"
                    >
                      {slide.sub}
                    </motion.p>
                  </div>
                )}

                {/* LIST HIGHLIGHT */}
                {slide.layout === 'list-highlight' && (
                  <div className="flex flex-col items-center justify-center h-full">
                    <motion.h2
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-5xl font-bold text-slate-900 mb-5 text-center"
                    >
                      {slide.title}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="text-2xl text-blue-600 mb-12 font-medium text-center"
                    >
                      {slide.subtitle}
                    </motion.p>
                    <div className="space-y-5 w-full max-w-3xl">
                      {slide.items.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.12, type: "spring", stiffness: 200 }}
                          whileHover={{ x: 10 }}
                          className="bg-white border-l-4 border-green-500 shadow-lg hover:shadow-xl p-6 rounded-xl flex items-center justify-between group transition-all"
                        >
                          <span className="font-semibold text-gray-700 text-xl">{item}</span>
                          <Target size={24} className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer - Fixed */}
            <div className="flex items-center justify-between px-10 py-4 bg-gradient-to-r from-gray-50 to-slate-50 border-t border-gray-200">
              <span className="text-gray-400 font-mono text-base">
                {current + 1} / {slides.length}
              </span>
              <div className="flex items-center gap-4">
                <button
                  onClick={prevSlide}
                  disabled={current === 0}
                  className="p-3.5 hover:bg-gray-200 rounded-xl transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={26} className="text-gray-600" />
                </button>
                <button
                  onClick={nextSlide}
                  disabled={current === slides.length - 1}
                  className="p-3.5 text-white rounded-xl transition-all shadow-lg shadow-orange-400/50 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90" style={{ background: 'linear-gradient(135deg, rgb(211, 44, 0) 0%, rgb(255, 82, 26) 100%)' }}
                >
                  <ChevronRight size={26} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Presentation;
