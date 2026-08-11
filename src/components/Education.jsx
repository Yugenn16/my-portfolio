import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Calendar, GraduationCap, PencilLine } from 'lucide-react'
import { education } from '../data/education'
import SectionHeading from './SectionHeading'

export default function Education() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  return (
    <section id="education" className="section">
      <div className="container-portfolio">
        <SectionHeading
          eyebrow="// education"
          title="Education"
          description="My academic background and what I studied along the way."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-3xl"
        >
          <div className="card overflow-hidden">
            <div className="flex items-center gap-4 bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-6 text-white sm:px-8">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <GraduationCap className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold sm:text-xl">{education.degree}</h3>
                <p className="text-sm text-indigo-100">{education.major}</p>
              </div>
            </div>

            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
                <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <PencilLine className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  {education.school}
                  {education.schoolPlaceholder && (
                    <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                      update me
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Calendar className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  Graduated {education.graduationYear}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                {education.summary}
              </p>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <BookOpen className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  Relevant Coursework
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <li key={course} className="chip">
                      {course}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-white">Capstone: </span>
                {education.capstone}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
