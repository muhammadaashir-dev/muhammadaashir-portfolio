import { useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { GithubIcon, LinkedInIcon } from '../components/ui/BrandIcons'
import SectionHeading from '../components/ui/SectionHeading'
import { contactLinks, profile } from '../data/portfolio'

const ICONS = {
  email: Mail,
  phone: Phone,
  linkedin: LinkedInIcon,
  github: GithubIcon,
  company: Globe,
}

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const WEB3FORMS_ACCESS_KEY = '3138456f-6bbc-4844-aa57-2e0c010f18eb'
function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Your name should be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a short message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please add a little more detail (at least 10 characters).'
  }

  return errors
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))

    if (errors[name]) {
      const nextErrors = validate({ ...form, [name]: value })
      setErrors((previous) => ({ ...previous, [name]: nextErrors[name] || '' }))
    }

    if (status === 'sent') setStatus('idle')
  }

  const handleBlur = (event) => {
    const { name } = event.target
    if (!form[name].trim()) return
    const nextErrors = validate(form)
    setErrors((previous) => ({ ...previous, [name]: nextErrors[name] || '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    const firstError = ['name', 'email', 'message'].find((key) => nextErrors[key])
    if (firstError) {
      setStatus('idle')
      document.getElementById(`contact-${firstError}`)?.focus()
      return
    }

    const subject =
      form.subject.trim() || `Hello from ${form.name.trim()} — via your portfolio`
    const body = [
      'Hi Muhammad Aashir,',
      '',
      form.message.trim(),
      '',
      '—',
      form.name.trim(),
      form.email.trim(),
    ].join('\n')

    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailto
    setStatus('sent')
  }

  return (
    <section
      id="contact"
      className="section-pad section-light relative overflow-hidden"
      aria-label="Contact Muhammad Aashir"
    >
      <div
        className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-brand-orange/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionHeading
              label="Contact"
              title={
                <>
                  Have a project in mind?
                  <br />
                  <span className="text-brand-orange">Send a message.</span>
                </>
              }
            />

            <p data-reveal className="mt-6 max-w-xl text-[1rem] leading-[1.85] text-slate-300">
              Whether it&apos;s a website, a WordPress build or a front-end role on a team, send
              a note through the form or use any of the links below. I read every message
              myself.
            </p>

            <div className="mt-9 border-t border-white/10" data-reveal data-reveal-delay="0.08">
              {contactLinks.map((link) => {
                const Icon = ICONS[link.id] || Globe
                const externalProps = link.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {}
                return (
                  <a key={link.id} href={link.href} className="contact-row group" {...externalProps}>
                    <span className="flex min-w-0 items-center gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-cloud transition-colors duration-300 group-hover:border-brand-orange/60 group-hover:bg-brand-orange/15 group-hover:text-brand-orange">
                        <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-brand-slate">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block truncate text-[0.96rem] font-bold tracking-[-0.01em] text-cloud">
                          {link.value}
                        </span>
                      </span>
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-brand-slate transition-all duration-300 group-hover:border-brand-orange group-hover:bg-brand-orange group-hover:text-ink">
                      <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                  </a>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8" data-reveal data-reveal-delay="0.12">
            <div className="relative">
              <div
                className="pointer-events-none absolute -right-5 -top-7 h-32 w-32 rounded-full border border-brand-orange/40 sm:-right-8 sm:-top-9 sm:h-40 sm:w-40"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-1 -top-3 h-16 w-16 rounded-full bg-brand-orange/20 blur-xl"
                aria-hidden="true"
              />

              <form
                className="contact-card relative p-6 sm:p-8 lg:p-9"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-brand-slate">
                      <span className="eyebrow-line" aria-hidden="true" />
                      Message
                    </p>
                    <h3 className="contact-form-title mt-3">Send a message</h3>
                  </div>
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-orange"
                    aria-hidden="true"
                  >
                    <Send size={17} strokeWidth={1.8} />
                  </span>
                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="form-label">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-field"
                    placeholder="Full name"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    required
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="form-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="form-label">
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-field"
                    placeholder="you@example.com"
                    autoComplete="email"
                    spellCheck="false"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    required
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="form-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="form-label">
                  Subject{' '}
                  <span className="font-medium normal-case tracking-normal text-brand-slate">
                    (optional)
                  </span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="form-field"
                  placeholder="What is the project about?"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  className="form-field resize-y"
                  placeholder="A few lines about the project, timeline or question..."
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'contact-message-error' : 'contact-form-note'}
                  required
                />
                {errors.message && (
                  <p id="contact-message-error" className="form-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-ink mt-7 w-full !min-h-[3.3rem]">
                {status === 'sent' ? 'Email draft ready' : 'Send message'}
                {status === 'sent' ? (
                  <CheckCircle2 size={17} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Send size={16} strokeWidth={2} className="btn-icon" aria-hidden="true" />
                )}
              </button>

              <div role="status" aria-live="polite">
                {status === 'sent' && (
                  <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-brand-orange/40 bg-brand-orange/10 px-4 py-3 text-[0.82rem] leading-relaxed text-cloud">
                    <CheckCircle2
                      size={16}
                      strokeWidth={2}
                      className="mt-0.5 shrink-0 text-brand-ember"
                      aria-hidden="true"
                    />
                    <span>
                      Your email draft is ready and your mail app should open now. If it
                      doesn&apos;t, write directly to{' '}
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-semibold underline underline-offset-2"
                      >
                        {profile.email}
                      </a>
                      .
                    </span>
                  </p>
                )}
              </div>

              <p id="contact-form-note" className="form-note mt-4 text-center">
                This form opens your email app with the message prepared. No data is stored on
                this site.
              </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
