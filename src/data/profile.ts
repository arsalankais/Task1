export type SectionId = 'home' | 'about' | 'skills' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export type TechIconKey =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'tailwind'
  | 'nodejs'
  | 'express'
  | 'mongodb'
  | 'mysql'
  | 'git'
  | 'github'
  | 'linkedin'
  | 'gmail'
  | 'vscode';

export interface SkillItem {
  name: string;
  icon: TechIconKey;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  items: SkillItem[];
}

export const PROFILE = {
  monogram: 'AK',
  name: 'Arsalan Kais',
  role: 'Full-Stack Developer',
  eyebrow: "HELLO, I'M",
  heroIntro:
    "Hello, I'm Arsalan Kais, a passionate Full-Stack Developer interested in building modern, responsive, and user-friendly web applications. I enjoy learning new technologies, solving problems, and turning ideas into practical digital experiences.",
  aboutHeading: 'About Me',
  aboutParagraphs: [
    'I am a Second-Year B.Tech Computer Science student with a strong passion for Full-Stack Web Development and modern web technologies. I enjoy building scalable, responsive, and user-friendly web applications that combine clean design with efficient functionality.',
    'My technical skills include HTML, CSS, JavaScript, TypeScript, React.js, Tailwind CSS, Node.js, Express.js, MongoDB, Git, and GitHub. I continuously work on improving my problem-solving skills, development practices, and understanding of real-world software development.',
    'I have a strong interest in creating responsive interfaces, building backend systems, and developing complete web applications from frontend to deployment. I enjoy learning new technologies, working on practical projects, and turning ideas into meaningful digital products.',
    'I am actively seeking opportunities to collaborate, learn, and grow as a Full-Stack Developer while contributing through technical skills, consistency, and a strong willingness to learn.',
  ],
  degree: 'B.Tech in Computer Science',
  year: 'Second-Year Undergraduate',
  institution: 'Bharati Vidyapeeth Deemed To Be University, Navi Mumbai',
  skillsHeading: 'My Skills',
  skillsSubheading:
    'Technologies and tools I use to build responsive, modern, and user-friendly web applications. Continuously learning and improving my technical skills to create better digital experiences.',
  contactHeading: 'Get In Touch',
  contactSubheading:
    'Have an opportunity or want to connect? Feel free to reach out.',
  email: 'aahmed19426@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=aahmed19426@gmail.com',
  githubUrl: 'https://github.com/arsalankais',
  githubHandle: 'github.com/arsalankais',
  linkedinUrl: 'https://www.linkedin.com/in/arsalan-kais-629365376/',
  linkedinHandle: 'linkedin.com/in/arsalan-kais-629365376',
  copyright: '© 2026 Arsalan Kais. All Rights Reserved.',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  {id: 'home', label: 'Home', href: '#home'},
  {id: 'about', label: 'About', href: '#about'},
  {id: 'skills', label: 'Skills', href: '#skills'},
  {id: 'contact', label: 'Contact', href: '#contact'},
] as const;

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Development',
    items: [
      {name: 'HTML5', icon: 'html5'},
      {name: 'CSS3', icon: 'css3'},
      {name: 'JavaScript', icon: 'javascript'},
      {name: 'TypeScript', icon: 'typescript'},
      {name: 'React.js', icon: 'react'},
      {name: 'Tailwind CSS', icon: 'tailwind'},
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Development',
    items: [
      {name: 'Node.js', icon: 'nodejs'},
      {name: 'Express.js', icon: 'express'},
    ],
  },
  {
    id: 'databases',
    index: '03',
    title: 'Databases',
    items: [
      {name: 'MongoDB', icon: 'mongodb'},
      {name: 'MySQL', icon: 'mysql'},
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools and Platforms',
    items: [
      {name: 'Git', icon: 'git'},
      {name: 'GitHub', icon: 'github'},
    ],
  },
] as const;
