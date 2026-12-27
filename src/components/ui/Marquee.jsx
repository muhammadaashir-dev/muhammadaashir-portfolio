import { Sparkles } from 'lucide-react'

export default function Marquee({ items, className = '', dark = false }) {
  const label = items.join(', ')

  return (
    <div
      className={`marquee border-y py-4 ${
        dark
          ? 'border-white/10 bg-ink text-cloud'
          : 'border-ink/10 bg-cloud text-ink'
      } ${className}`}
      role="marquee"
      aria-label={label}
    >
      <div className="marquee__track">
        {[0, 1].map((groupIndex) => (
          <div
            className="marquee__group"
            key={groupIndex}
            aria-hidden={groupIndex === 1 ? 'true' : undefined}
          >
            {items.map((item, itemIndex) => (
              <span className="marquee-item" key={`${groupIndex}-${itemIndex}`}>
                <span>{item}</span>
                <Sparkles
                  size={15}
                  strokeWidth={1.5}
                  className={dark ? 'text-brand-orange' : 'text-ink'}
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
