import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail,
  Link2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Info,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react'
import GlassCard from '../components/GlassCard'
import Button from '../components/Button'
import Input from '../components/Input'
import StepIndicator from '../components/StepIndicator'
import Toast from '../components/Toast'
import { sendMagicLink, verifyMagicLink, validateEmail, validateMagicLink, getErrorMessage } from '../services/api'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'
import { formatDate } from '../utils/format'

const STORAGE_KEY = 'osaragi_prem_activation_result'

export default function Activation() {
  const navigate = useNavigate()
  const reduced = useReducedMotionPref()
  const verifySectionRef = useRef(null)

  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [magicLink, setMagicLink] = useState('')

  const [emailError, setEmailError] = useState('')
  const [linkError, setLinkError] = useState('')

  const [sending, setSending] = useState(false)
  const [verifying, setVerifying] = useState(false)

  const [sendSuccess, setSendSuccess] = useState(null) // { email, message }
  const [verifyOutcome, setVerifyOutcome] = useState(null) // normalized result when not premium-success navigation

  const [toast, setToast] = useState({ open: false, type: 'info', message: '' })

  const showToast = (type, message) => setToast({ open: true, type, message })
  const closeToast = () => setToast((t) => ({ ...t, open: false }))

  // Scroll verify section into view when moving to step 2 (helpful on mobile)
  useEffect(() => {
    if (step === 2 && verifySectionRef.current) {
      const t = setTimeout(() => {
        verifySectionRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      }, 120)
      return () => clearTimeout(t)
    }
  }, [step, reduced])

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    if (emailError) setEmailError('')
  }

  const handleLinkChange = (e) => {
    setMagicLink(e.target.value)
    if (linkError) setLinkError('')
  }

  const handleSendLink = async (e) => {
    e.preventDefault()
    closeToast()
    setVerifyOutcome(null)

    const check = validateEmail(email)
    if (!check.ok) {
      setEmailError(check.error)
      return
    }

    setSending(true)
    try {
      const result = await sendMagicLink(check.value)
      setSendSuccess({
        email: result.email,
        message: result.message,
      })
      setEmail(result.email)
      setStep(2)
      showToast('success', 'Magic link sent. Check your inbox and spam folder.')
    } catch (err) {
      const msg = getErrorMessage(err, 'Could not send the magic link. Please try again.')
      showToast('error', msg)
    } finally {
      setSending(false)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    closeToast()
    setVerifyOutcome(null)

    const emailCheck = validateEmail(email)
    if (!emailCheck.ok) {
      setEmailError(emailCheck.error)
      setStep(1)
      return
    }

    const linkCheck = validateMagicLink(magicLink)
    if (!linkCheck.ok) {
      setLinkError(linkCheck.error)
      return
    }

    setVerifying(true)
    try {
      const result = await verifyMagicLink({
        email: emailCheck.value,
        magicLink: linkCheck.value,
      })

      if (result.success && result.premium) {
        // Store only safe display data for the success page (no idToken, no magicLink).
        const safePayload = {
          success: true,
          premium: true,
          message: result.message,
          email: result.email,
          uid: result.uid,
          membershipStatus: result.membershipStatus,
          planName: result.planName,
          orderId: result.orderId,
          validUntil: result.validUntil,
          features: result.features,
          hasIdToken: result.hasIdToken,
          verifiedAt: new Date().toISOString(),
        }
        try {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(safePayload))
        } catch {
          // If sessionStorage is unavailable, we still navigate with state
        }
        navigate('/success', { state: safePayload, replace: true })
        return
      }

      // Verification call completed but premium not confirmed active
      setVerifyOutcome(result)
      if (result.success && !result.premium) {
        showToast('info', 'Verification completed, but premium is not active on this account.')
      } else {
        showToast('error', result.message || 'Verification failed. Please check your magic link and try again.')
      }
    } catch (err) {
      const msg = getErrorMessage(err, 'Verification failed. Please try again.')
      showToast('error', msg)
    } finally {
      setVerifying(false)
    }
  }

  const handleBackToStep1 = () => {
    setStep(1)
    setVerifyOutcome(null)
    closeToast()
  }

  const handleReset = () => {
    setStep(1)
    setEmail('')
    setMagicLink('')
    setEmailError('')
    setLinkError('')
    setSendSuccess(null)
    setVerifyOutcome(null)
    closeToast()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="pt-24 sm:pt-28 pb-16 sm:pb-20"
    >
      <Toast
        open={toast.open}
        type={toast.type}
        message={toast.message}
        onClose={closeToast}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors mb-6 focus-ring rounded-md px-1 py-1"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-secondary mb-4">
            <span className="h-px w-6 bg-secondary/60" />
            OSARAGI PREM
            <span className="h-px w-6 bg-secondary/60" />
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Activate Your <span className="text-gradient">Premium</span>
          </h1>
          <p className="mt-4 text-muted leading-relaxed">
            Follow the two simple steps below. We’ll send a magic link to your email, then verify it to confirm your premium status.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Step indicator */}
          <GlassCard className="p-4 sm:p-5 mb-5">
            <StepIndicator currentStep={step} />
          </GlassCard>

          <div className="grid gap-5">
            {/* STEP 1 */}
            <motion.div
              layout={!reduced}
              transition={{ duration: 0.25 }}
            >
              <GlassCard className={['p-5 sm:p-7', step === 2 ? 'border-white/5' : 'border-primary/20'].join(' ')}>
                <div className="flex items-start gap-4 mb-6">
                  <div className={[
                    'h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border',
                    step === 1 ? 'bg-primary/15 border-primary/30 text-primary' : 'bg-white/5 border-white/10 text-muted',
                  ].join(' ')}>
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-secondary mb-1">Step 1</p>
                    <h2 className="text-xl font-semibold text-white">Send Magic Link</h2>
                    <p className="mt-1 text-sm text-muted leading-relaxed">
                      Enter the email address of the account you want to activate. We’ll send a secure magic link to that inbox.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSendLink} className="space-y-4">
                  <Input
                    label="Email address"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={handleEmailChange}
                    error={emailError}
                    disabled={sending || verifying}
                    hint={step === 2 ? 'You can edit your email if you need to resend the link.' : undefined}
                  />

                  <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                    <Button
                      type="submit"
                      loading={sending}
                      disabled={sending || verifying}
                      className="w-full sm:w-auto"
                    >
                      {sendSuccess ? 'Resend Magic Link' : 'Send Magic Link'}
                      {!sending && <ArrowRight className="h-4 w-4" />}
                    </Button>
                    {sendSuccess && step === 2 && (
                      <p className="text-xs text-muted">
                        Didn’t get it? Check spam or resend.
                      </p>
                    )}
                  </div>
                </form>

                <AnimatePresence>
                  {sendSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-4"
                    >
                      <div className="flex gap-3">
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-emerald-100">Magic link has been sent!</p>
                          <p className="mt-1 text-sm text-emerald-100/80 leading-relaxed">
                            {sendSuccess.message || 'Please check your email inbox and spam folder.'}
                          </p>
                          <p className="mt-2 text-xs text-emerald-100/70">
                            Sent to: <span className="font-medium text-emerald-100">{sendSuccess.email}</span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </motion.div>

            {/* STEP 2 */}
            <div ref={verifySectionRef} className="scroll-mt-24">
              <GlassCard className={['p-5 sm:p-7 transition-all duration-200', step === 2 ? 'border-primary/20' : 'border-white/5 opacity-95'].join(' ')}>
                <div className="flex items-start gap-4 mb-6">
                  <div className={[
                    'h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border',
                    step === 2 ? 'bg-primary/15 border-primary/30 text-primary' : 'bg-white/5 border-white/10 text-muted',
                  ].join(' ')}>
                    <Link2 className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-secondary mb-1">Step 2</p>
                    <h2 className="text-xl font-semibold text-white">Verify Magic Link</h2>
                    <p className="mt-1 text-sm text-muted leading-relaxed">
                      Paste the full magic link from your email below. We’ll verify it and confirm your premium status.
                    </p>
                  </div>
                </div>

                {step === 1 && !sendSuccess ? (
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex gap-3">
                    <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-white font-medium">Complete Step 1 first</p>
                      <p className="text-sm text-muted mt-1 leading-relaxed">
                        Send a magic link to your email, then come back here to paste it for verification.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleVerify} className="space-y-4">
                    <Input
                      label="Email address"
                      name="verify-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={handleEmailChange}
                      error={emailError}
                      disabled={sending || verifying}
                    />
                    <div>
                      <label htmlFor="magicLink" className="block text-sm font-medium text-[#D7DBE7] mb-2">
                        Magic link
                      </label>
                      <textarea
                        id="magicLink"
                        name="magicLink"
                        rows={4}
                        placeholder="Paste the full magic link from your email here..."
                        value={magicLink}
                        onChange={handleLinkChange}
                        disabled={sending || verifying}
                        aria-invalid={Boolean(linkError)}
                        aria-describedby={linkError ? 'magicLink-error' : 'magicLink-hint'}
                        className={[
                          'w-full rounded-xl bg-[#0D1020]/80 border px-4 py-3.5 text-[14px] text-white placeholder:text-muted/70',
                          'outline-none transition-all duration-200 focus-ring resize-y min-h-[112px]',
                          'border-white/10 focus:border-primary/70 focus:bg-[#0F1326]',
                          linkError ? 'border-danger/60 focus:border-danger/70' : '',
                        ].join(' ')}
                      />
                      {linkError ? (
                        <p id="magicLink-error" className="mt-2 text-sm text-red-300" role="alert">
                          {linkError}
                        </p>
                      ) : (
                        <p id="magicLink-hint" className="mt-2 text-sm text-muted">
                          Tip: copy the entire link from the email (including https://).
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button
                        type="submit"
                        loading={verifying}
                        disabled={sending || verifying}
                        className="w-full sm:w-auto"
                      >
                        Verify Premium
                        {!verifying && <Sparkles className="h-4 w-4" />}
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={handleBackToStep1}
                        disabled={sending || verifying}
                        className="w-full sm:w-auto"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Step 1
                      </Button>
                    </div>
                  </form>
                )}

                {/* Non-premium / failed verification outcome */}
                <AnimatePresence>
                  {verifyOutcome && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className={[
                        'mt-5 rounded-xl border p-4',
                        verifyOutcome.success && !verifyOutcome.premium
                          ? 'border-amber-400/25 bg-amber-500/10'
                          : 'border-red-400/25 bg-red-500/10',
                      ].join(' ')}
                    >
                      <div className="flex gap-3">
                        <AlertTriangle
                          className={[
                            'h-5 w-5 shrink-0 mt-0.5',
                            verifyOutcome.success && !verifyOutcome.premium ? 'text-amber-300' : 'text-red-300',
                          ].join(' ')}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white">
                            {verifyOutcome.success && !verifyOutcome.premium
                              ? 'Verification completed, but Premium is not active'
                              : 'Verification was not successful'}
                          </p>
                          <p className="mt-1 text-sm text-white/80 leading-relaxed break-words">
                            {verifyOutcome.message}
                          </p>

                          <div className="mt-3 grid gap-2 text-xs text-white/75 sm:grid-cols-2">
                            {verifyOutcome.email && (
                              <div className="rounded-lg bg-black/20 border border-white/5 px-3 py-2">
                                <span className="text-white/50 block mb-0.5">Email</span>
                                <span className="break-all">{verifyOutcome.email}</span>
                              </div>
                            )}
                            {verifyOutcome.membershipStatus && (
                              <div className="rounded-lg bg-black/20 border border-white/5 px-3 py-2">
                                <span className="text-white/50 block mb-0.5">Membership Status</span>
                                <span className="break-words">{verifyOutcome.membershipStatus}</span>
                              </div>
                            )}
                            {verifyOutcome.planName && (
                              <div className="rounded-lg bg-black/20 border border-white/5 px-3 py-2">
                                <span className="text-white/50 block mb-0.5">Plan</span>
                                <span className="break-words">{verifyOutcome.planName}</span>
                              </div>
                            )}
                            {verifyOutcome.validUntil && (
                              <div className="rounded-lg bg-black/20 border border-white/5 px-3 py-2">
                                <span className="text-white/50 block mb-0.5">Valid Until</span>
                                <span className="break-words">{formatDate(verifyOutcome.validUntil) || verifyOutcome.validUntil}</span>
                              </div>
                            )}
                          </div>

                          <p className="mt-3 text-xs text-white/60 leading-relaxed">
                            You can try again with a fresh magic link. If the issue continues, make sure you pasted the full link from the correct email.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </div>

            {/* Help / Security note */}
            <GlassCard className="p-5 sm:p-6">
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Privacy & security note</h3>
                  <p className="mt-1 text-sm text-muted leading-relaxed">
                    Your magic link is used only to complete verification and is not stored in your browser. For your safety, never share your magic link or tokens with anyone.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs text-muted hover:text-white underline underline-offset-2 decoration-white/20 hover:decoration-white/50 transition-colors"
                    >
                      Reset form
                    </button>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
