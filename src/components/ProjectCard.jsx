import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, FolderGit2, Maximize2 } from 'lucide-react'
import ProjectPreview from './ProjectPreview'

export default function ProjectCard({ project, onView }) {
  const prefersReducedMotion = useReducedMotion()
  const hasDemo = Boolean(project.demo)

  const previewContent = (label, OverlayIcon) => (
    <>
      <ProjectPreview variant={project.preview} image={project.image} />
      <span className="absolute top-3 left-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm dark:bg-white/90 dark:text-slate-900">
        {project.category}
      </span>
      <span className="absolute inset-0 flex items-center justify-center bg-slate-900/0 opacity-0 transition-all duration-300 group-hover:bg-slate-900/40 group-hover:opacity-100">
        <span className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg">
          <OverlayIcon className="h-4 w-4" aria-hidden="true" />
          {label}
        </span>
      </span>
    </>
  )

  return (
    <motion.article
      variants={prefersReducedMotion ? undefined : { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }}
      initial={prefersReducedMotion ? false : 'hidden'}
      whileInView={prefersReducedMotion ? undefined : 'show'}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:border-indigo-500/50"
    >
      {hasDemo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View live demo for ${project.name}`}
          className="relative block w-full cursor-pointer bg-transparent p-0 text-left"
        >
          {previewContent('View Live', ExternalLink)}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onView(project)}
          aria-label={`View details for ${project.name}`}
          className="relative block w-full cursor-pointer bg-transparent p-0 text-left"
        >
          {previewContent('View details', Maximize2)}
        </button>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
          {project.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.shortDescription}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
          {project.technologies.length > 4 && (
            <li className="chip">+{project.technologies.length - 4}</li>
          )}
        </ul>

        <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button type="button" onClick={() => onView(project)} className="btn-primary flex-1 !py-2.5">
            View Project
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !px-3.5 !py-2.5"
              aria-label={`View ${project.name} source code on GitHub`}
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Source</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
