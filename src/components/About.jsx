import { motion, useReducedMotion } from 'framer-motion'
import { Award, BookOpenCheck, Code2, Layers, Quote } from 'lucide-react'
import { site } from '../config'
import SectionHeading from './SectionHeading'

const stats = [
  {
    icon: Award,
    title: 'BSIT Graduate',
    description: 'Bachelor of Science in Information Technology',
  },
  {
    icon: Code2,
    title: 'Web & Mobile Development',
    description: 'Focused on modern, responsive digital experiences',
  },
  {
    icon: Layers,
    title: 'Multiple Academic Projects',
    description: 'Capstone, web, mobile, and database-driven systems',
  },
  {
    icon: BookOpenCheck,
    title: 'Full-Stack Experience',
    description: 'Front-end, back-end, and database development',
  },
]

export default function About() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  return (
    <section id="about" className="section">
      <div className="container-portfolio">
        <SectionHeading
          eyebrow="// about-me"
          title="About Me"
          description="A quick look at who I am, what I build, and the developer I'm becoming."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="space-y-5 text-base leading-relaxed lg:col-span-3"
          >
            <p>
              Hi, I'm <strong className="font-semibold text-slate-900 dark:text-white">{site.name}</strong>, a{' '}
              {site.degree} graduate specializing in {site.major.replace('Major in ', '')}. I build responsive,
              user-friendly, and functional digital experiences using modern web and mobile technologies.
            </p>
            <p>
              Through my academic and capstone projects, I've developed{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                responsive websites, web applications, mobile applications, and database-driven systems
              </strong>{' '}
              — working with Firebase applications, CRUD systems, administrative dashboards, and QR-based systems
              along the way.
            </p>
            <p>
              I care about turning ideas into software that actually works — clean interfaces, thoughtful UX, and
              reliable code. I'm continuously improving my skills and always learning new technologies, and I'm
              excited to bring that energy to real teams and real products.
            </p>

            <div className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-500/20 dark:bg-indigo-500/5">
              <Quote className="mb-2 h-5 w-5 text-indigo-500" aria-hidden="true" />
              <p className="font-mono text-sm text-slate-700 italic dark:text-slate-300">"{site.motto}"</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: index * 0.08 }}
                  className="card flex flex-col gap-3 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:border-indigo-500/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{stat.title}</h3>
                    <p className="mt-1 text-sm leading-snug text-slate-500 dark:text-slate-400">
                      {stat.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
