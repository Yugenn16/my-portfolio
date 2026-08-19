import cathsPreview from './image/caths.png'
import gearsPreview from './image/gears.png'
import lakad3Preview from './image/lakad3.png'
import thriftPreview from './image/thrift.png'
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
    github: '',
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
      'Gears is a web landing page centered on trending technologies. It provides an approachable space where users can find different news for trending technologies.',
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
  {
    id: 'lakad3',
    name: 'LAKAD 3: Discover Central Luzon',
    category: 'Website Landing Page',
    shortDescription:
      'A website landing page for Discovering Central Luzon, designed to introduce the destinations and foods.',
    description:
      'LAKAD 3 is a website landing page I built to showcase the event and its purpose. It presents the event in an approachable way, helping visitors learn what it is about and find everything about the destinations here in Central Luzon.',
    problem:
      'Events often lack a clear online presence, making it hard for people to learn about them, understand their purpose, and find relevant details quickly.',
    solution:
      'The LAKAD 3 landing page gives the event a dedicated online space that explains its story and purpose through a clean, responsive design that works on any device.',
    features: [
      'Event overview and introduction',
      'Purpose and mission section',
      'Responsive design across devices',
      'Modern landing page layout',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Bootstrap', 'Node.js', 'HTML', 'JavaScript'],
    role: 'Front-end developer — designed and built the landing page.',
    github: '',
    demo: 'https://lakad3.netlify.app/',
    image: lakad3Preview,
    preview: 'qrcode',
  },
  {
    id: 'tara-na-thrift',
    name: 'Tara na Thrift',
    category: 'Web App',
    shortDescription:
      'An online thrift store that showcases curated second-hand finds, letting customers browse available pieces and order through Facebook.',
    description:
      'Tara na Thrift is an online thrift store platform that brings curated, affordable pre-loved pieces to customers. The site presents available items in a clean, browsable catalog, and every piece can be ordered directly by messaging the shop on Facebook — keeping the buying experience simple and personal.',
    problem:
      'Thrift shops usually sell through social media posts that quickly get buried, making it hard for customers to browse what is currently available and for the shop to present its pieces in an organized way.',
    solution:
      'Tara na Thrift gives the shop a dedicated online catalog where pieces are showcased clearly and consistently. Customers can browse what is available at any time and place an order with a quick Facebook message, closing the gap between discovery and purchase.',
    features: [
      'Curated thrift item catalog',
      'Available pieces showcase',
      'Facebook direct ordering',
      'Responsive design across devices',
      'Clean, approachable storefront',
    ],
    technologies: ['React', 'Vite', 'Firebase', 'JavaScript', 'Responsive UI'],
    role: '',
    github: '',
    demo: 'https://tarana-thrift.web.app/',
    image: thriftPreview,
    preview: 'qrcode',
  },
]
