export default function Loading({ label = 'Loading...', size = 'md', className = '' }) {
  const sizeMap = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-2',
    lg: 'h-10 w-10 border-[3px]',
  }
  return (
    <div className={['inline-flex items-center gap-3 text-muted', className].join(' ')} role="status" aria-live="polite">
      <span
        className={[
          'inline-block rounded-full border-white/15 border-t-primary animate-spin',
          sizeMap[size] || sizeMap.md,
        ].join(' ')}
        aria-hidden="true"
      />
      {label && <span className="text-sm">{label}</span>}
    </div>
  )
}
