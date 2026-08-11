export const proficiencyLevels = [
  { value: 'Proficient', color: 'bg-emerald-500', label: 'Comfortable building with this daily' },
  { value: 'Intermediate', color: 'bg-sky-500', label: 'Confident with common tasks and projects' },
  { value: 'Familiar', color: 'bg-slate-400', label: 'Hands-on exposure, still growing' },
]

export const skillCategories = [
  {
    id: 'frontend',
    label: 'Front-End Development',
    icon: 'layout',
    skills: [
      { name: 'HTML5', level: 'Proficient' },
      { name: 'CSS3', level: 'Proficient' },
      { name: 'JavaScript', level: 'Proficient' },
      { name: 'React', level: 'Intermediate' },
      { name: 'Responsive Web Design', level: 'Proficient' },
    ],
  },
  {
    id: 'backend',
    label: 'Back-End / Database',
    icon: 'database',
    skills: [
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'PHP', level: 'Intermediate' },
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'Firebase', level: 'Intermediate' },
      { name: 'Firestore', level: 'Intermediate' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Development',
    icon: 'smartphone',
    skills: [
      { name: 'Flutter', level: 'Intermediate' },
      { name: 'Android Studio', level: 'Intermediate' },
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    icon: 'wrench',
    skills: [
      { name: 'Git', level: 'Intermediate' },
      { name: 'GitHub', level: 'Intermediate' },
      { name: 'VS Code', level: 'Proficient' },
      { name: 'Figma', level: 'Intermediate' },
      { name: 'Canva', level: 'Proficient' },
    ],
  },
  {
    id: 'other',
    label: 'Other Technologies',
    icon: 'sparkles',
    skills: [
      { name: 'REST APIs', level: 'Intermediate' },
      { name: 'CRUD Operations', level: 'Intermediate' },
      { name: 'Authentication', level: 'Intermediate' },
      { name: 'QR Code Integration', level: 'Intermediate' },
      { name: 'Database Management', level: 'Intermediate' },
      { name: 'Responsive Design', level: 'Proficient' },
    ],
  },
]
