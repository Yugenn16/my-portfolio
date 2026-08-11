import { motion, useReducedMotion } from 'framer-motion'
import { Database, LayoutTemplate, Smartphone, Sparkles, Wrench } from 'lucide-react'
import { proficiencyLevels, skillCategories } from '../data/skills'
import SectionHeading from './SectionHeading'

const iconMap = {
  layout: LayoutTemplate,
  database: Database,
  smartphone: Smartphone,
  wrench: Wrench,
  sparkles: Sparkles,
}

const levelColorMap = proficiencyLevels.reduce(
  (map, level) => {
    map[level.value] = level.color
    return map
  },
  {},
)

export default function Skills() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  return (
    <section id="skills" className="section bg-slate-100/60 dark:bg-slate-900/40">
      <div className="container-portfolio">
        <SectionHeading
          eyebrow="// skills"
          title="Technical Skills"
          description="The tools and technologies I use to design, build, and ship web and mobile applications."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon]
            return (
              <motion.article
                key={category.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: index * 0.08 }}
                className="card flex flex-col p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:border-indigo-500/50"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{category.label}</h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="chip group"
                      title={levelColorMap[skill.level] ? `${skill.level}` : ''}
                    >
                      {levelColorMap[skill.level] && (
                        <span
                          className={`h-2 w-2 rounded-full ${levelColorMap[skill.level]}`}
                          aria-hidden="true"
                        />
                      )}
                      {skill.name}
                      <span className="hidden text-slate-400 sm:inline dark:text-slate-500">
                        · {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
        >
          {proficiencyLevels.map((level) => (
            <span key={level.value} className="inline-flex items-center gap-2" title={level.label}>
              <span className={`h-2.5 w-2.5 rounded-full ${level.color}`} aria-hidden="true" />
              <span className="font-semibold">{level.value}</span>
            </span>
          ))}
          <span className="w-full text-center text-xs text-slate-400 sm:w-auto dark:text-slate-500">
            — self-assessed, based on real project work
          </span>
        </motion.div>
      </div>
    </section>
  )
}
