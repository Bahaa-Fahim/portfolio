/**
 * Centralized data for the portfolio.
 * All content in one place for easy maintenance.
 */

export const personalInfo = {
  name: 'Bahaa Fahim',
  role: 'Front-End Developer',
  location: 'Giza, Egypt',
  email: 'bhafhym@gmail.com',
  github: 'https://github.com/Bahaa-Fahim',
  linkedin: 'https://www.linkedin.com/in/bahaa-fahim-mohammed-930b2b363',
  summary:
    'Front-End Developer and Computer Systems & Control Engineering graduate with a strong foundation in HTML5, CSS3, JavaScript (ES6+), and React.js. Focused on building responsive, user-friendly, and high-performance web applications with clean, maintainable code.',
};

export const skills = {
  core: {
    label: 'Core',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js'],
  },
  libraries: {
    label: 'Libraries & Styling',
    items: ['React Router', 'Bootstrap', 'Tailwind CSS', 'React Icons'],
  },
  react: {
    label: 'React & Data',
    items: [
      'React Hooks (useState, useEffect)',
      'Context API',
      'REST APIs',
      'Fetch API',
      'Axios',
    ],
  },
  tools: {
    label: 'Tools',
    items: ['Git & GitHub', 'Vite', 'npm', 'VS Code', 'Vercel', 'Figma (Basic)'],
  },
};

export const projects = [
  {
    id: 'ems',
    number: '01',
    title: 'Employee Management System',
    subtitle: 'Graduation Project',
    description:
      'A responsive employee management system with CRUD operations, search functionality, and a clean React-based user interface. Features role-based access control, employee profiles, and a modern dashboard.',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'REST API'],
    github: 'https://github.com/Bahaa-Fahim/Employee-Management-System',
    live: 'https://employee-management-system-six-ruby.vercel.app',
    featured: true,
  },
  {
    id: 'weather',
    number: '02',
    title: 'Weather App',
    subtitle: 'API Integration',
    description:
      'A responsive weather application that fetches real-time weather data using a REST API based on user-selected cities. Clean interface with dynamic weather display.',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'REST API'],
    github: 'https://github.com/Bahaa-Fahim/weather-app-by-vanilla-js',
    live: null,
    featured: false,
  },
  {
    id: 'todo',
    number: '03',
    title: 'To-Do List',
    subtitle: 'Vanilla JavaScript',
    description:
      'A task management application with features to add, edit, delete, and complete tasks through an intuitive user interface. Tasks persist across browser sessions using localStorage.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Bahaa-Fahim/To-Do-List-by-vanilla-js',
    live: null,
    featured: false,
  },
];

export const experience = [
  {
    role: 'Programming Instructor',
    company: '3C Online School',
    location: 'Remote / Egypt',
    period: 'Feb 2024 — Oct 2025',
    responsibilities: [
      'Taught programming and AI concepts to students aged 6–18.',
      'Worked with HTML, CSS, Python, Scratch, and App Inventor.',
      'Created interactive learning experiences tailored to different age groups.',
      'Helped students build their own projects from concept to completion.',
    ],
    transferable: ['Communication', 'Problem-solving', 'Technical mentoring', 'Curriculum design'],
  },
];

export const education = [
  {
    degree: 'Bachelor of Science',
    field: 'Computer Systems & Control Engineering',
    institution: 'Al-Azhar University — Faculty of Engineering',
    period: '2021 — 2025',
    note: 'Graduated May 2025',
  },
];

export const training = [
  {
    title: 'Frontend Development Training',
    institution: 'ITI — Information Technology Institute',
    description: '120-hour training program covering HTML, CSS, JavaScript, and React.js.',
    status: 'Completed',
  },
  {
    title: 'React Front-End Development Course',
    institution: 'Eraasoft',
    description: 'Comprehensive React.js front-end development course.',
    status: 'Currently Enrolled',
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
