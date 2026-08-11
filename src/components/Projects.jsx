import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { projectCategories, projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  const handleView = (project) => setSelectedProject(project)

  return (
    <section id="projects" className="section">
      <div className="container-portfolio">
        <SectionHeading
          eyebrow="// featured-projects"
          title="Featured Projects"
          description="Selected work from my capstone and academic projects — real systems built end to end."
        />

        <div className="mb-10 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Filter projects by category">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                filter === category
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onView={handleView} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="py-12 text-center text-slate-500 dark:text-slate-400">
            No projects in this category yet.
          </p>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
