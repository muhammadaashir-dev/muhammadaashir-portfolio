export default function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center'

  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} ${className}`}>
      <p data-reveal className={`eyebrow text-brand-orange ${centered ? 'justify-center' : ''}`}>
        <span className="eyebrow-line" aria-hidden="true" />
        <span>{label}</span>
        {centered && <span className="eyebrow-line" aria-hidden="true" />}
      </p>

      <h2
        data-reveal
        data-reveal-delay="0.06"
        className="text-balance mt-5 font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-cloud"
      >
        {title}
      </h2>

      {description && (
        <p
          data-reveal
          data-reveal-delay="0.12"
          className={`mt-6 max-w-2xl text-[1.01rem] leading-[1.8] text-slate-300 ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
