import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Crown,
  Mail,
  Calendar,
  Package,
  Hash,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react'
import GlassCard from '../components/GlassCard'
import Button from '../components/Button'
import { formatDate } from '../utils/format'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'

const STORAGE_KEY = 'osaragi_prem_activation_result'

function readStoredResult() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return parsed
  } catch {
    return null
  }
}

function InfoRow({ icon: Icon, label, value }) {
  if (value === null || value === undefined || value === '') return null
  return (
    <div className="flex items-start gap-3 py-3 border-b border-white/5 last:border-b-0">
      <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted uppercase tracking-wider mb-0.5">{label}</p>
        <p className="text-sm sm:text-[15px] text-white break-words">{value}</p>
      </div>
    </div>
  )
}

export default function Success() {
  const location = useLocation()
  const navigate = useNavigate()
  const reduced = useReducedMotionPref()
  const [result, setResult] = useState(() => location.state || readStoredResult())

  useEffect(() => {
    // Prefer fresh navigation state when present
    if (location.state && typeof location.state === 'object') {
      setResult(location.state)
    }
  }, [location.state])

  const isPremium = Boolean(result && result.success === true && result.premium === true)

  const formattedValidUntil = useMemo(() => formatDate(result?.validUntil), [result?.validUntil])

  const featureList = useMemo(() => {
    if (!result || !Array.isArray(result.features)) return []
    return result.features
      .map((f) => {
        if (typeof f === 'string') return f
        if (f && typeof f === 'object') return f.name || f.title || f.label || JSON.stringify(f)
        return null
      })
      .filter(Boolean)
  }, [result])

  // If no result data at all, show a friendly empty state
  if (!result) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="pt-28 sm:pt-32 pb-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <GlassCard className="p-6 sm:p-10 text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-5">
              <Sparkles className="h-7 w-7" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">No activation result yet</h1>
            <p className="mt-3 text-muted leading-relaxed max-w-md mx-auto">
              Start the activation process first. Once your verification is confirmed, your premium details will appear here.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/activate">
                <Button size="lg" className="w-full sm:w-auto">
                  Go to Activation
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </GlassCard>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="pt-24 sm:pt-28 pb-16 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Success hero */}
          <div className="text-center mb-8">
            <motion.div
              initial={reduced ? false : { scale: 0.9, opacity: 0 }}
              animate={reduced ? {} : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto relative w-20 h-20 mb-6"
            >
              <div className="absolute inset-0 rounded-full bg-primary/25 blur-xl" aria-hidden="true" />
              <div className={[
                'relative w-20 h-20 rounded-full flex items-center justify-center border',
                isPremium
                  ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-400'
                  : 'bg-amber-500/10 border-amber-400/30 text-amber-300',
              ].join(' ')}>
                {isPremium ? <BadgeCheck className="h-10 w-10" /> : <AlertTriangle className="h-10 w-10" />}
              </div>
            </motion.div>

            {isPremium ? (
              <>
                <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 mb-5">
                  <Crown className="h-3.5 w-3.5" />
                  Premium Confirmed
                </p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                  You're Now <span className="text-gradient">Premium!</span>
                </h1>
                <p className="mt-4 text-muted text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
                  Your premium activation has been successfully verified. Here are the details from your activation.
                </p>
              </>
            ) : (
              <>
                <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-200 mb-5">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Status Update
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Verification Result
                </h1>
                <p className="mt-4 text-muted leading-relaxed max-w-xl mx-auto">
                  The verification response was received, but premium is not confirmed as active. Review the details below.
                </p>
              </>
            )}
          </div>

          {/* Details card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={reduced ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <GlassCard className="p-5 sm:p-7 border-primary/20 overflow-hidden relative">
              <div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-primary/15 blur-3xl pointer-events-none" aria-hidden="true" />
              <div className="relative">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-5 border-b border-white/10">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-secondary mb-1">Membership Details</p>
                    <h2 className="text-xl font-semibold text-white">Activation Summary</h2>
                  </div>
                  <div className={[
                    'inline-flex items-center gap-2 self-start rounded-full px-3 py-1.5 text-sm font-semibold border',
                    isPremium
                      ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-200'
                      : 'bg-amber-500/10 border-amber-400/25 text-amber-200',
                  ].join(' ')}>
                    <span className={['h-2 w-2 rounded-full', isPremium ? 'bg-emerald-400' : 'bg-amber-400'].join(' ')} />
                    {result.membershipStatus || (isPremium ? 'PREMIUM ACTIVE' : 'NOT ACTIVE')}
                  </div>
                </div>

                {/* Main info */}
                <div className="divide-y divide-white/5">
                  <InfoRow icon={Mail} label="Email" value={result.email} />
                  <InfoRow icon={Crown} label="Membership Status" value={result.membershipStatus} />
                  <InfoRow icon={Package} label="Plan" value={result.planName} />
                  <InfoRow icon={Hash} label="Order ID" value={result.orderId} />
                  <InfoRow
                    icon={Calendar}
                    label="Valid Until"
                    value={formattedValidUntil || result.validUntil}
                  />
                  <InfoRow
                    icon={ShieldCheck}
                    label="Premium Status"
                    value={isPremium ? 'Active' : (result.premium === false ? 'Not active' : null)}
                  />
                </div>

                {/* Features */}
                {featureList.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <p className="text-xs text-muted uppercase tracking-wider mb-3">Features</p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {featureList.map((feature, idx) => (
                        <li key={`${feature}-${idx}`} className="flex items-start gap-2 text-sm text-[#DCE1EE]">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span className="break-words">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Message from API */}
                {result.message && (
                  <div className="mt-6 rounded-xl bg-white/[0.03] border border-white/10 p-4">
                    <p className="text-xs text-muted uppercase tracking-wider mb-1.5">Message</p>
                    <p className="text-sm text-[#DCE1EE] leading-relaxed break-words">{result.message}</p>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>

          {/* Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link to="/" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Link to="/activate" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Activate Another Account
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <p className="mt-6 text-xs text-muted leading-relaxed text-center sm:text-left">
            This page shows the result returned by the verification service. Sensitive tokens are never displayed.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
