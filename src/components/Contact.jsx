import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Facebook, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send, XCircle } from 'lucide-react'
import { site } from '../config'
import { sendMessage } from '../lib/contactService'
import SectionHeading from './SectionHeading'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialValues = { name: '', email: '', subject: '', message: '' }

function validateField(name, value) {
  const trimmed = value.trim()
  switch (name) {
    case 'name':
      return trimmed ? '' : 'Please enter your name.'
    case 'email':
      if (!trimmed) return 'Please enter your email address.'
      return EMAIL_PATTERN.test(trimmed) ? '' : 'Please enter a valid email address.'
    case 'subject':
      return trimmed ? '' : 'Please enter a subject.'
    case 'message':
      if (!trimmed) return 'Please enter your message.'
      return trimmed.length >= 10 ? '' : 'Your message should be at least 10 characters.'
    default:
      return ''
  }
}

function validateAll(values) {
  const errors = {}
  Object.keys(values).forEach((key) => {
    const error = validateField(key, values[key])
    if (error) errors[key] = error
  })
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateAll(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    setStatus('loading')
    setServerError('')
    try {
      const result = await sendMessage(values)
      if (result.notConfigured) {
        setStatus('notConfigured')
      } else {
        setStatus('success')
        setValues(initialValues)
        setErrors({})
        setTouched({})
      }
    } catch (error) {
      setServerError(error?.message || 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  const contactLinks = [
    { icon: Github, label: 'GitHub', url: site.socials.github.url, handle: 'GitHub profile' },
    { icon: Linkedin, label: 'LinkedIn', url: site.socials.linkedin.url, handle: 'LinkedIn profile' },
    { icon: Facebook, label: 'Facebook', url: site.socials.facebook.url, handle: 'Facebook profile' },
    { icon: Mail, label: 'Email', url: `mailto:${site.email}`, handle: site.email },
  ]

  const phoneHref = `tel:${site.phone.replace(/\D/g, '').replace(/^0/, '+63')}`

  const fieldProps = (name, type = 'text') => ({
    id: `contact-${name}`,
    name,
    type,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': Boolean(errors[name]) || undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    className: `input ${errors[name] ? 'input-error' : ''}`,
  })

  return (
    <section id="contact" className="section">
      <div className="container-portfolio">
        <SectionHeading
          eyebrow="// contact"
          title="Let's Work Together"
          description="Have a project, opportunity, or idea in mind? I'd love to hear from you."
        />

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-5">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="space-y-4 lg:col-span-2"
          >
            <div className="card p-6">
              <h3 className="text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                Get in touch
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                I'm open to junior developer roles, freelance work, internships, and collaborations. Reach out and
                let's talk about what we can build together.
              </p>

              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <a href={`mailto:${site.email}`} className="break-all hover:text-indigo-600 dark:hover:text-indigo-400">
                    {site.email}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <a href={phoneHref} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {site.location}
                </li>
              </ul>

              <div className="mt-6 flex gap-3">
                {contactLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.label}
                      href={link.url}
                      target={link.url.startsWith('mailto') ? undefined : '_blank'}
                      rel={link.url.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                      aria-label={link.handle}
                      title={link.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            </div>

            {status === 'notConfigured' && (
              <div role="alert" className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
                <h4 className="flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  Form not connected yet
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-amber-700 dark:text-amber-200/70">
                  Your message wasn't sent because no email service is configured. Set the Google Apps Script endpoint
                  by editing <code className="rounded bg-amber-100/70 px-1.5 py-0.5 font-mono dark:bg-amber-500/15">src/config.js</code>{' '}
                  (see the README for steps). For now, email me directly at{' '}
                  <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a>.
                </p>
              </div>
            )}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-3"
          >
            <form className="card p-6 sm:p-8" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="label">
                    Name
                  </label>
                  <input {...fieldProps('name')} placeholder="Your name" autoComplete="name" required />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-500" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-email" className="label">
                    Email
                  </label>
                  <input
                    {...fieldProps('email', 'email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-500" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="label">
                  Subject
                </label>
                <input {...fieldProps('subject')} placeholder="What's this about?" required />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-red-500" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="label">
                  Message
                </label>
                <textarea
                  {...fieldProps('message')}
                  placeholder="Tell me about your project, role, or idea…"
                  rows={6}
                  required
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-red-500" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <button type="submit" className="btn-primary w-full" disabled={status === 'loading'}>
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/5 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Message sent successfully. Thanks for reaching out — I'll get back to you as soon as I can.
                  </span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50/70 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/5 dark:text-red-300"
                >
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{serverError || 'Something went wrong. Please try again.'}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
