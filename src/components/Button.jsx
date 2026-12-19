import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-gradient-to-r from-primary to-secondary text-white shadow-glowSm hover:shadow-glow border border-white/10',
  secondary:
    'bg-white/5 text-white border border-white/15 hover:bg-white/10 hover:border-primary/40',
  ghost:
    'bg-transparent text-muted hover:text-white hover:bg-white/5 border border-transparent',
  danger:
    'bg-danger/10 text-red-200 border border-danger/30 hover:bg-danger/20',
}

const sizes = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
  sm: 'px-4 py-2 text-sm',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  ...props
}) {
  const isDisabled = disabled || loading
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      whileTap={isDisabled ? undefined : { scale: 0.985 }}
      whileHover={isDisabled ? undefined : { y: -1 }}
      transition={{ duration: 0.18 }}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-wide transition-all duration-200 focus-ring',
        'disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        className,
      ].join(' ')}
      {...props}
    >
      {loading && (
        <span
          className="inline-block h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
          aria-hidden="true"
        />
      )}
      <span>{loading ? 'Please wait...' : children}</span>
    </motion.button>
  )
}
