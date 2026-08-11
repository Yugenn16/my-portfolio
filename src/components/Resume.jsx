import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Download, FileText, Info } from 'lucide-react'
import { site } from '../config'
import SectionHeading from './SectionHeading'

export default function Resume() {
  const [cvState, setCvState] = useState('checking')
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    let cancelled = false
    const check = async () => {
      try {
        const response = await fetch(site.cvFile, { method: 'HEAD' })
        if (!cancelled) setCvState(response.ok ? 'available' : 'missing')
      } catch {
        if (!cancelled) setCvState('missing')
      }
    }
    check()
    return () => {
      cancelled = true
    }
  }, [])

  const fadeUp = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  return (
    <section id="resume" className="section bg-slate-100/60 dark:bg-slate-900/40">
      <div className="container-portfolio">
        <SectionHeading
          eyebrow="// resume"
          title="Resume / CV"
          description="Want to know more about my experience?"
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="card mx-auto flex max-w-3xl flex-col items-center gap-6 p-8 text-center sm:flex-row sm:p-10 sm:text-left"
        >
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/25">
            <FileText className="h-8 w-8" aria-hidden="true" />
          </span>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {cvState === 'available' ? 'Download my CV' : 'My CV is on the way'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              A one-page summary of my education, skills, projects, and contact details — perfect for recruiters and
              potential clients.
            </p>
          </div>

          <div className="shrink-0">
            {cvState === 'checking' && (
              <span className="btn-outline cursor-wait" aria-hidden="true">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Checking…
              </span>
            )}
            {cvState === 'available' && (
              <a href={site.cvFile} download="Christian-Joseph-Mallari-CV.pdf" className="btn-primary">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            )}
            {cvState === 'missing' && (
              <span
                className="btn cursor-default border border-dashed border-slate-300 text-slate-400 dark:border-slate-700 dark:text-slate-500"
                title="CV file not found yet"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                CV coming soon
              </span>
            )}
          </div>
        </motion.div>

        {cvState === 'missing' && (
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mx-auto mt-6 flex max-w-3xl flex-wrap items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-4 text-sm text-slate-600 dark:border-amber-500/20 dark:bg-amber-500/5 dark:text-slate-400"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
            No CV file found at{' '}
            <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
              {site.cvFile}
            </code>
            . Add{' '}
            <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
              public/assets/Christian-Joseph-Mallari-CV.pdf
            </code>{' '}
            to enable the download button.
          </motion.p>
        )}
      </div>
    </section>
  )
}
