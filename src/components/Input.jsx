import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  { label, error, hint, id, className = '', containerClassName = '', rightSlot, ...props },
  ref
) {
  const inputId = id || props.name
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined

  return (
    <div className={['w-full', containerClassName].join(' ')}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-[#D7DBE7] mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={[
            'w-full rounded-xl bg-[#0D1020]/80 border px-4 py-3.5 text-[15px] text-white placeholder:text-muted/70',
            'outline-none transition-all duration-200 focus-ring',
            'border-white/10 focus:border-primary/70 focus:bg-[#0F1326]',
            error ? 'border-danger/60 focus:border-danger/70' : '',
            rightSlot ? 'pr-12' : '',
            className,
          ].join(' ')}
          {...props}
        />
        {rightSlot && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">
            {rightSlot}
          </div>
        )}
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="mt-2 text-sm text-red-300" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
})

export default Input
