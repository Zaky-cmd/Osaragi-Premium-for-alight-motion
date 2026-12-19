import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react'

const styles = {
  success: {
    icon: CheckCircle2,
    wrap: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-100',
    iconColor: 'text-emerald-400',
  },
  error: {
    icon: AlertCircle,
    wrap: 'border-red-400/25 bg-red-500/10 text-red-100',
    iconColor: 'text-red-400',
  },
  info: {
    icon: Info,
    wrap: 'border-primary/25 bg-primary/10 text-violet-100',
    iconColor: 'text-violet-300',
  },
}

export default function Toast({ open, type = 'info', message, onClose, duration = 4500 }) {
  useEffect(() => {
    if (!open || !duration) return
    const t = setTimeout(() => onClose?.(), duration)
    return () => clearTimeout(t)
  }, [open, duration, message, onClose])

  const style = styles[type] || styles.info
  const Icon = style.icon

  return (
    <div className="pointer-events-none fixed top-20 right-4 left-4 sm:left-auto sm:w-[380px] z-[60] flex flex-col gap-2">
      <AnimatePresence>
        {open && message && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={[
              'pointer-events-auto glass-strong rounded-xl border px-4 py-3 shadow-lg',
              style.wrap,
            ].join(' ')}
            role={type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
          >
            <div className="flex items-start gap-3">
              <Icon className={['h-5 w-5 mt-0.5 shrink-0', style.iconColor].join(' ')} aria-hidden="true" />
              <p className="text-sm leading-relaxed flex-1">{message}</p>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 p-1 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors focus-ring"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
