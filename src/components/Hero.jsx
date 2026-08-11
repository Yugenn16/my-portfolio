import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Download, MessageCircle, Sparkles } from 'lucide-react'
import {
  SiCss,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiXampp,
} from 'react-icons/si'
import { site } from '../config'
import profilePhoto from '../assets/profile.JPG'

const techBadges = [
  { label: 'React', Icon: SiReact, color: '#61DAFB', position: 'left-[98%] top-1/2' },
  { label: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E', position: 'left-[92%] top-[26%]' },
  { label: 'HTML', Icon: SiHtml5, color: '#E34F26', position: 'left-[74%] top-[8%]' },
  { label: 'CSS', Icon: SiCss, color: '#1572B6', position: 'left-1/2 top-[2%]' },
  { label: 'Tailwind', Icon: SiTailwindcss, color: '#06B6D4', position: 'left-[26%] top-[8%]' },
  { label: 'Firebase', Icon: SiFirebase, color: '#FFCA28', position: 'left-[8%] top-[26%]' },
  { label: 'Flutter', Icon: SiFlutter, color: '#02569B', position: 'left-[2%] top-1/2' },
  { label: 'XAMPP', Icon: SiXampp, color: '#FB7A24', position: 'left-[8%] top-[74%]' },
  { label: 'MySQL', Icon: SiMysql, color: '#4479A1', position: 'left-[26%] top-[92%]' },
  { label: 'PHP', Icon: SiPhp, color: '#777BB4', position: 'left-1/2 top-[98%]' },
  { label: 'Node.js', Icon: SiNodedotjs, color: '#339933', position: 'left-[74%] top-[92%]' },
  { label: 'Git', Icon: SiGit, color: '#F05032', position: 'left-[92%] top-[74%]' },
]

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  }

  const itemVariants = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  }

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(60rem 30rem at 75% 20%, rgba(99,102,241,0.12), transparent 60%), radial-gradient(40rem 20rem at 10% 80%, rgba(168,85,247,0.10), transparent 60%)',
        }}
      />

      <div className="container-portfolio grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-12">
        <motion.div variants={containerVariants} initial="hidden" animate="show">
          <motion.p
            variants={itemVariants}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {site.tagline}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl xl:text-6xl dark:text-white"
          >
            {site.heroIntro}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400"
          >
            {site.heroText}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={site.cvFile} download="Christian-Joseph-Mallari-CV.pdf" className="btn-outline">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <a href="#contact" className="btn-ghost">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Let's Talk
            </a>
          </motion.div>

          <motion.blockquote
            variants={itemVariants}
            className="mt-10 border-l-2 border-indigo-500 pl-4 font-mono text-sm text-slate-500 italic dark:text-slate-400"
          >
            "{site.motto}"
          </motion.blockquote>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative mx-auto aspect-square w-full max-w-xs sm:max-w-sm">
            <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-indigo-500/25 blur-3xl" />
            <div className="absolute inset-[14%] overflow-hidden rounded-full shadow-2xl shadow-indigo-500/30">
              <img
                src={profilePhoto}
                alt="Portrait of Christian Joseph Mallari"
                className="h-full w-full object-cover object-[center_25%]"
              />
            </div>

            <div aria-hidden="true" className="absolute inset-0 animate-orbit">
              {techBadges.map((badge) => (
                <span
                  key={badge.label}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${badge.position}`}
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full animate-orbit-reverse sm:h-11 sm:w-11 drop-shadow-md"
                    style={{ color: badge.color }}
                    title={badge.label}
                  >
                    <badge.Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>
                </span>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              {site.shortRole}
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
