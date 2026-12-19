import { Check } from 'lucide-react'

export default function StepIndicator({ currentStep = 1, steps = [] }) {
  const defaultSteps = [
    { id: 1, label: 'Send Magic Link', short: 'Email' },
    { id: 2, label: 'Verify & Activate', short: 'Verify' },
  ]
  const items = steps.length ? steps : defaultSteps

  return (
    <ol className="flex items-center gap-3 sm:gap-4 w-full">
      {items.map((step, index) => {
        const status =
          currentStep > step.id ? 'done' : currentStep === step.id ? 'active' : 'upcoming'
        return (
          <li key={step.id} className="flex items-center gap-3 flex-1 min-w-0">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={[
                  'h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 border transition-all duration-200',
                  status === 'done'
                    ? 'bg-primary/20 border-primary/50 text-primary'
                    : status === 'active'
                      ? 'bg-primary text-white border-primary shadow-glowSm'
                      : 'bg-white/5 border-white/10 text-muted',
                ].join(' ')}
                aria-hidden="true"
              >
                {status === 'done' ? <Check className="h-4 w-4" /> : step.id}
              </div>
              <div className="min-w-0">
                <p
                  className={[
                    'text-sm font-medium truncate',
                    status === 'upcoming' ? 'text-muted' : 'text-white',
                  ].join(' ')}
                >
                  <span className="sm:hidden">{step.short || step.label}</span>
                  <span className="hidden sm:inline">{step.label}</span>
                </p>
                <p className="text-[11px] text-muted hidden sm:block">
                  {status === 'done' ? 'Completed' : status === 'active' ? 'In progress' : 'Pending'}
                </p>
              </div>
            </div>
            {index < items.length - 1 && (
              <div className="flex-1 h-px bg-white/10 mx-1 min-w-[16px]">
                <div
                  className={[
                    'h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300',
                    status === 'done' ? 'w-full' : 'w-0',
                  ].join(' ')}
                />
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
