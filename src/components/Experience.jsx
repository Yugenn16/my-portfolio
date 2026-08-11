import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, GraduationCap } from 'lucide-react'
import { experience } from '../data/experience'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  return (
    <section id="experience" className="section bg-slate-100/60 dark:bg-slate-900/40">
      <div className="container-portfolio">
        <SectionHeading
          eyebrow="// experience"
          title="Experience"
          description="Academic and project experience built during my BSIT program — hands-on development from concept to delivery."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute top-0 bottom-0 left-[15px] w-px bg-slate-200 sm:left-[19px] dark:bg-slate-800" aria-hidden="true" />

          <ol className="space-y-8">
            {experience.map((item, index) => (
              <motion.li
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: index * 0.05 }}
                className="relative pl-12 sm:pl-16"
              >
                <span className="absolute top-1 left-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-indigo-500 bg-white sm:h-10 sm:w-10 dark:bg-slate-950">
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" aria-hidden="true" />
                </span>

                <div className="card p-5 transition-all duration-200 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/10 sm:p-6 dark:hover:border-indigo-500/50">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500">{item.period}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
