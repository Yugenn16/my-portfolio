import cathsPreview from './image/caths.png'
import gearsPreview from './image/gears.png'
export const projectCategories = ['All', 'Web App', 'Mobile App', 'Website Landing Page']

// Project photo options:
//   - `preview: 'qrcode' | 'gears'` → shows the built-in generated
//     artwork. Pick the closest style, or add your own in ProjectPreview.jsx.
//   - `image: <import>` → use a REAL screenshot/photo instead. Import the file
//     at the top of this file (e.g. `import cathsPreview from './image/caths.png'`)
//     and set image to that import. When set, it overrides `preview`.
//   - `demo: 'https://…'` → if present, the card's hover overlay becomes
//     "View Live" and links straight to the live demo (opens in a new tab).

export const projects = [
  {
    id: 'qr-asset-tracking',
    name: 'CATHS Asset Management System',
    category: 'Web App',
    shortDescription:
      'A web and mobile asset management system that tracks, maintains, and monitors school assets using QR codes.',
    description:
      'The CATHS Asset Management System is my capstone project. It was built to help schools keep an accurate, real-time record of every asset they own — from laptops and projectors to laboratory equipment and furniture. Each asset is tagged with a unique QR code so personnel can identify, check out, return, or report an item in seconds using a mobile scanner.',
    problem:
      'Schools commonly track assets with paper logbooks and spreadsheets, which are slow to update, easy to misplace, and make it nearly impossible to know where an item is, who is holding it, or whether it needs maintenance.',
    solution:
      'The system replaces manual tracking with QR codes. Admin can register assets, generate scannable QR codes, and monitor maintenance and requests in one dashboard, while personnel use a lightweight mobile scanner to check assets in and out on the spot.',
    features: [
      'Asset registration and categorization',
      'QR code generation for each asset',
      'QR code scanning via mobile device',
      'Real-time asset tracking and history',
      'Maintenance monitoring and scheduling',
      'Asset request and approval management',
      'Audit trail of all transactions',
      'Reports and dashboard analytics',
      'Role-based user management',
    ],
    technologies: [
      'React',
      'Firebase',
      'PDF Generation',
      'JavaScript',
      'Responsive UI',
    ],
    role: '',
    github: 'https://github.com/your-username/qr-asset-tracking-system',
    demo: 'https://caths-ams-mobile.web.app/login',
    image: cathsPreview,
    preview: 'qrcode',
  },
  {
    id: 'gears',
    name: 'Gears',
    category: 'Website Landing Page',
    shortDescription:
      'A web landing page concept focused on trending interactive digital technology.',
    description:
      'Gears is a web landing page centered on trending techonologies. It provides an approachable space where users can find different news for trending technologies.',
    problem:
      'Keeping up with the rapid evolution of technology can be challenging, as new gadgets, innovations, and breakthroughs are constantly emerging. People need an accessible platform where they can discover technology trends, products, and important industry news in one place.',
    solution:
      'GEARS provides a centralized technology platform that showcases emerging gadgets, innovations, and technology news. It helps users stay informed about the latest developments while encouraging curiosity, awareness, and interest in the future of technology.',
    features: [
      'Technology and gadget showcase',
      'Latest technology news',
      'Dedicated technology section',
      'About Us and team information',
      'Contact section',
    ],
    technologies: ['Web Development', 'Html', 'Css', 'JavaScript'],
    role: 'Concept designer and front-end developer — shaped the UX flow and built the interactive interface.',
    github: '',
    demo: 'https://finalswma3cwebdevkosa.netlify.app',
    image: gearsPreview,
    preview: 'gears',
  },
]
