import { ArrowUp, Code2, Facebook, Github, Heart, Linkedin, Mail } from 'lucide-react'
import { site } from '../config'

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const socials = [
  { icon: Github, label: 'GitHub', url: site.socials.github.url },
  { icon: Linkedin, label: 'LinkedIn', url: site.socials.linkedin.url },
  { icon: Facebook, label: 'Facebook', url: site.socials.facebook.url },
  { icon: Mail, label: 'Email', url: `mailto:${site.email}` },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container-portfolio py-12">
        <div className="flex flex-col items-center gap-8 text-center">
          <a href="#home" className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </span>
            {site.name}
          </a>

          <p className="-mt-4 font-mono text-sm text-slate-500 dark:text-slate-400">{site.shortRole}</p>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.icon
              const isMail = social.url.startsWith('mailto')
              return (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex w-full flex-col items-center gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:justify-between dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              © 2026 {site.name}. All Rights Reserved.
            </p>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
