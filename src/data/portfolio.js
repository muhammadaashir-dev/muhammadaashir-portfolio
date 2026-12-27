export const profile = {
  name: 'Muhammad Aashir',
  firstName: 'Muhammad',
  lastName: 'Aashir',
  title: 'Web Developer',
  roles: ['Web Developer', 'Computer Science Student', 'CFO at NovaroX Digital Company'],
  email: 'aashirdev235@gmail.com',
  phoneDisplay: '0328 6883475',
  phoneHref: 'tel:+923286883475',
  photo: '/images/profile.png',
  avatar: '/images/avatar.jpg',
  headline: 'I build responsive websites and study how machines learn.',
  description:
    "I'm Muhammad Aashir — a Web Developer and Computer Science student at IUB, and I serve as CFO at NovaroX Digital Company. I build responsive websites with HTML, CSS, JavaScript and WordPress, and I'm working toward a career in Artificial Intelligence.",
  company: {
    name: 'NovaroX Digital Company',
    role: 'Chief Financial Officer (CFO)',
    shortRole: 'CFO',
    since: 'January 1, 2026',
    url: 'https://www.novaroxdigital.com/',
  },
  university: {
    name: 'The Islamia University of Bahawalpur',
    shortName: 'IUB',
    degree: 'BS Computer Science',
    batch: '2024–2028',
    semester: '6th Semester',
    status: 'Ongoing',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/muhammadaashir2/',
    github: 'https://github.com/muhammadaashir-dev',
    githubRepos: 'https://github.com/muhammadaashir-dev?tab=repositories',
  },
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const heroMarquee = [
  'Web Development',
  'Artificial Intelligence',
  'NovaroX Digital Company',
  'Computer Science',
  'JavaScript',
  'Python',
  'WordPress',
  'Responsive Design',
]

export const aboutParagraphs = [
  "I'm Muhammad Aashir — a Web Developer, Computer Science student at IUB, and CFO at NovaroX Digital Company.",
  'I work mainly on the front end: semantic HTML, modern CSS and JavaScript, with Bootstrap for layouts and WordPress when a project needs a CMS.',
  'Alongside my degree, I serve as CFO at NovaroX Digital Company. I joined the company as an intern and later moved into a leadership role.',
  'I am also learning Python, and my main interest is Artificial Intelligence — how machine learning models are trained and used in real products.',
  'Right now I am sharpening my JavaScript fundamentals, building responsive interfaces and studying the maths behind machine learning.',
  'My goal is to work as an AI Engineer, building software that learns from data and helps people make better decisions.',
  'If you would like to work together or talk about web development or AI, feel free to get in touch.',
]

export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    title: 'Front-end, built carefully.',
    description:
      'Semantic HTML, modern CSS and JavaScript — responsive layouts that hold up on phones, tablets and desktops.',
    skills: [
      { name: 'HTML5', glyph: 'H5', note: 'Structure' },
      { name: 'CSS3', glyph: 'C3', note: 'Styling' },
      { name: 'JavaScript', glyph: 'JS', note: 'Interaction' },
      { name: 'Bootstrap', glyph: 'B', note: 'Framework' },
      { name: 'Responsive Web Design', glyph: 'RW', note: 'Every screen' },
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    title: 'Python',
    description: 'Comfortable with the basics: variables, loops, functions and problem solving.',
    skills: [{ name: 'Python', glyph: 'Py', note: 'Language' }],
  },
  {
    id: 'cms',
    label: 'CMS',
    title: 'WordPress',
    description: 'Sites you can update yourself — pages, posts and content managed without touching code.',
    skills: [{ name: 'WordPress', glyph: 'W', note: 'Platform' }],
  },
  {
    id: 'tools',
    label: 'Tools',
    title: 'Version control & collaboration.',
    description: 'Git for tracking changes and GitHub for hosting repositories, reviewing work and collaborating.',
    skills: [
      { name: 'Git', glyph: 'Git', note: 'Version control' },
      { name: 'GitHub', glyph: 'GH', note: 'Collaboration' },
    ],
  },
]

export const experienceItems = [
  {
    id: 'cfo',
    period: 'January 1, 2026 — Present',
    tag: 'Current',
    role: 'Chief Financial Officer (CFO)',
    company: 'NovaroX Digital Company',
    companyUrl: 'https://www.novaroxdigital.com/',
    description: 'Serving as Chief Financial Officer at NovaroX Digital Company since January 1, 2026.',
    active: true,
  },
  {
    id: 'intern',
    period: 'Earlier role',
    tag: 'Foundation',
    role: 'Intern',
    company: 'NovaroX Digital Company',
    companyUrl: 'https://www.novaroxdigital.com/',
    description:
      'Began my professional journey at NovaroX Digital Company as an intern and progressed into a leadership role.',
  },
  {
    id: 'freelance',
    period: 'Ongoing',
    tag: 'Independent',
    role: 'Freelance Web Developer',
    company: 'Independent',
    companyUrl: null,
    description: 'Building responsive, user-friendly websites as an independent web developer.',
  },
]

/**
 * Add future projects here. Each entry supports:
 * { title, description, tags: string[], image, liveUrl, repoUrl, year }
 * The Projects section automatically switches from its curated empty state
 * to a project grid as soon as this array contains an item.
 */
export const projects = []

export const goals = [
  {
    title: 'Artificial Intelligence',
    text: 'How intelligent systems are designed and trained.',
  },
  {
    title: 'Machine Learning',
    text: 'Models that learn from data and make predictions.',
  },
  {
    title: 'Modern Web Technologies',
    text: 'Fast, accessible interfaces for the web.',
  },
  {
    title: 'Intelligent Applications',
    text: 'Software that adapts to how people use it.',
  },
  {
    title: 'Software Development',
    text: 'Clean architecture and dependable code.',
  },
  {
    title: 'Continuous Learning',
    text: 'Reading, practising and staying current.',
  },
]

export const contactLinks = [
  {
    id: 'email',
    label: 'Email',
    value: 'aashirdev235@gmail.com',
    href: 'mailto:aashirdev235@gmail.com',
    external: false,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '0328 6883475',
    href: 'tel:+923286883475',
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: '/in/muhammadaashir2',
    href: 'https://www.linkedin.com/in/muhammadaashir2/',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: '@muhammadaashir-dev',
    href: 'https://github.com/muhammadaashir-dev',
    external: true,
  },
  {
    id: 'company',
    label: 'NovaroX Digital Company',
    value: 'novaroxdigital.com',
    href: 'https://www.novaroxdigital.com/',
    external: true,
  },
]
