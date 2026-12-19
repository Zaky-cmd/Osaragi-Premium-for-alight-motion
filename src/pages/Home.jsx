import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Mail,
  Link2,
  BadgeCheck,
  ChevronDown,
  Clock,
  Lock,
  Wand2,
  Play,
} from 'lucide-react'
import Button from '../components/Button'
import GlassCard from '../components/GlassCard'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] },
  }),
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const features = [
  {
    icon: Zap,
    title: 'Fast & Simple',
    desc: 'A guided two-step flow that gets you from email to activation without confusion.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure by Design',
    desc: 'Your magic link is used only for verification and never stored in your browser.',
  },
  {
    icon: Wand2,
    title: 'Premium Experience',
    desc: 'A clean, calm interface built to feel professional on both mobile and desktop.',
  },
  {
    icon: Clock,
    title: 'Real-Time Status',
    desc: 'Clear feedback at every step, including honest status when something goes wrong.',
  },
]

const steps = [
  {
    icon: Mail,
    step: '01',
    title: 'Enter your email',
    desc: 'Provide the email address linked to your Alight Motion account.',
  },
  {
    icon: Link2,
    step: '02',
    title: 'Receive a magic link',
    desc: 'We request a secure magic link to be sent to your inbox (check spam too).',
  },
  {
    icon: BadgeCheck,
    step: '03',
    title: 'Verify & activate',
    desc: 'Paste the magic link to verify and see your premium status instantly.',
  },
]

const faqs = [
  {
    q: 'What is OSARAGI PREM?',
    a: 'OSARAGI PREM is a premium activation interface that helps you activate Alight Motion Premium through a simple, guided two-step process.',
  },
  {
    q: 'Is my magic link stored?',
    a: 'No. Your magic link is only used to complete the verification request. It is not saved to local storage, and sensitive tokens are never shown in the interface.',
  },
  {
    q: 'Where do I find the magic link?',
    a: 'After Step 1, a magic link is sent to the email you entered. Open your inbox (and spam/junk folder), copy the full link from the email, and paste it into Step 2.',
  },
  {
    q: 'What if verification succeeds but premium is not active?',
    a: 'OSARAGI PREM only shows "Premium" when the verification response confirms it. If the response indicates premium is not active, the page will show the actual status returned by the service.',
  },
  {
    q: 'Which email should I use?',
    a: 'Use the email address that belongs to the Alight Motion account you want to activate. Make sure you have access to its inbox.',
  },
]

function SectionHeading({ eyebrow, title, desc, align = 'center' }) {
  return (
    <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-secondary mb-4">
        <span className="h-px w-6 bg-secondary/60" />
        {eyebrow}
        <span className="h-px w-6 bg-secondary/60" />
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {desc && <p className="mt-4 text-muted text-base sm:text-lg leading-relaxed">{desc}</p>}
    </div>
  )
}

function HeroVisual({ reduced }) {
  return (
    <div className="relative w-full max-w-[520px] mx-auto lg:mx-0">
      <div className="absolute -inset-6 bg-primary/20 blur-3xl rounded-full opacity-60" aria-hidden="true" />
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        animate={reduced ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative glass-strong rounded-3xl p-5 sm:p-6 border border-white/10 shadow-glow"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="text-[11px] text-muted font-medium tracking-wide">OSARAGI PREM</span>
        </div>

        {/* Timeline mock */}
        <div className="rounded-2xl bg-[#0B0E1A] border border-white/5 p-4 sm:p-5 mb-4 overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Play className="h-4 w-4 text-primary ml-0.5" />
              </div>
              <div>
                <p className="text-xs font-medium text-white">Creative Project</p>
                <p className="text-[10px] text-muted">Premium workspace</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Premium Ready
            </span>
          </div>

          {/* Abstract timeline tracks */}
          <div className="space-y-2.5">
            {[
              { w: '72%', color: 'from-primary/70 to-secondary/50', label: 'Video' },
              { w: '55%', color: 'from-fuchsia-500/50 to-primary/50', label: 'FX' },
              { w: '84%', color: 'from-violet-400/40 to-accent/30', label: 'Audio' },
            ].map((track) => (
              <div key={track.label} className="flex items-center gap-3">
                <span className="text-[10px] text-muted w-8 shrink-0">{track.label}</span>
                <div className="flex-1 h-7 rounded-md bg-white/[0.03] border border-white/5 relative overflow-hidden">
                  <motion.div
                    initial={reduced ? false : { width: 0 }}
                    animate={{ width: track.w }}
                    transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute left-2 top-1 bottom-1 rounded bg-gradient-to-r ${track.color} border border-white/10`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Playhead */}
          <div className="mt-4 relative h-px bg-white/10">
            <div className="absolute -top-1 left-[45%] w-px h-6 bg-primary/80" />
            <div className="absolute -top-1.5 left-[45%] -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-primary shadow-glowSm" />
          </div>
        </div>

        {/* Status cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
            <p className="text-[10px] text-muted uppercase tracking-wider mb-1">Status</p>
            <p className="text-sm font-semibold text-emerald-300 flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4" /> Active
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
            <p className="text-[10px] text-muted uppercase tracking-wider mb-1">Process</p>
            <p className="text-sm font-semibold text-white flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-primary" /> Secure
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function FaqItem({ q, a }) {
  return (
    <details className="group glass rounded-2xl border border-white/10 overflow-hidden">
      <summary className="list-none cursor-pointer flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left">
        <span className="font-medium text-white text-[15px] sm:text-base pr-2">{q}</span>
        <span className="shrink-0 h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted group-open:text-primary group-open:border-primary/30 transition-colors">
          <ChevronDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" />
        </span>
      </summary>
      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
        <p className="text-sm sm:text-[15px] text-muted leading-relaxed">{a}</p>
      </div>
    </details>
  )
}

export default function Home() {
  const reduced = useReducedMotionPref()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* HERO */}
      <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
            <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-2xl">
              <motion.div variants={fadeUp} custom={0}>
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-accent mb-6">
                  <Sparkles className="h-3.5 w-3.5" />
                  Premium activation, made effortless
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                custom={1}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]"
              >
                <span className="text-white">Your Premium</span>
                <br />
                <span className="text-gradient">Experience Starts Here.</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                custom={2}
                className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-xl"
              >
                Unlock your creative experience with a simple and secure premium activation process.
                OSARAGI PREM guides you from email to verified status in just two steps.
              </motion.p>

              <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link to="/activate" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto">
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#how-it-works" className="w-full sm:w-auto">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    How It Works
                  </Button>
                </a>
              </motion.div>

              <motion.div
                variants={fadeUp}
                custom={4}
                className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Secure verification
                </span>
                <span className="inline-flex items-center gap-2">
                  <Zap className="h-4 w-4 text-primary" />
                  2-step activation
                </span>
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-primary" />
                  Real status check
                </span>
              </motion.div>
            </motion.div>

            <div className="lg:pl-4">
              <HeroVisual reduced={reduced} />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-16 sm:py-20 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why OSARAGI PREM"
            title="Built for a smooth premium experience"
            desc="Every detail is designed to feel clear, calm, and trustworthy—from the first click to the final confirmation."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={f.title}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={reduced ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                >
                  <GlassCard className="h-full p-6 hover:border-primary/30 transition-colors duration-200">
                    <div className="h-11 w-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-white text-lg">{f.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{f.desc}</p>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 sm:py-20 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="Three simple steps to premium"
            desc="No complicated setup. Just follow the guided flow and verify your status in minutes."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.title}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={reduced ? {} : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                >
                  <GlassCard className="h-full p-6 sm:p-7 relative overflow-hidden">
                    <div className="absolute top-4 right-5 font-display text-5xl font-bold text-white/[0.04] select-none">
                      {s.step}
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary/25 to-secondary/10 border border-primary/25 flex items-center justify-center text-primary mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase mb-2">Step {s.step}</p>
                    <h3 className="font-semibold text-white text-xl">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{s.desc}</p>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-10 text-center">
            <Link to="/activate">
              <Button size="lg">
                Start Activation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST / CTA BAND */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GlassCard className="p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-secondary/10 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-secondary tracking-wide mb-2">Ready when you are</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  A premium flow that respects your time.
                </h2>
                <p className="mt-3 text-muted leading-relaxed">
                  Clear steps, honest status, and a clean interface. Activate with confidence—no clutter, no guesswork.
                </p>
              </div>
              <div className="flex-shrink-0 w-full sm:w-auto">
                <Link to="/activate" className="block">
                  <Button size="lg" className="w-full sm:w-auto">
                    Activate Now
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-20 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            desc="A few quick answers before you get started."
          />
          <div className="mt-10 max-w-3xl mx-auto space-y-3">
            {faqs.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-20 sm:pb-24 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted mb-4">Your creative experience deserves a premium touch.</p>
          <Link to="/activate">
            <Button size="lg">
              Get Started with OSARAGI PREM
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </motion.div>
  )
}
