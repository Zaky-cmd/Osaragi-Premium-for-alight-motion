export default function GlassCard({ children, className = '', as: Tag = 'div', ...props }) {
  return (
    <Tag
      className={[
        'glass rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.25)]',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </Tag>
  )
}
