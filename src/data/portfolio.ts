export type Project = {
  number: string
  name: string
  description: string
  image: string
  imageAlt: string
  category: string
  technologies: string[]
  githubUrl: string
  liveUrl: string
}

export type Portfolio = {
  name: string
  initials: string
  headline: string
  introduction: string
  location: string
  availability: string
  profileImage: string
  email: string
  formEndpoint: string
  about: string[]
  skills: { category: string; items: string[] }[]
  projects: Project[]
  experience: {
    role: string
    organization: string
    period: string
    description: string
  }[]
  education: {
    qualification: string
    institution: string
    period: string
    detail: string
  }[]
  achievements: { title: string; organization: string; year: string }[]
  socials: { label: string; url: string }[]
}

export const portfolio: Portfolio = {
  name: 'Your Name',
  initials: 'YN',
  headline: 'Your professional headline goes here.',
  introduction:
    'A short introduction about the work you do, the people you do it for, and what makes your approach yours.',
  location: 'Your City, Country',
  availability: 'Available for select opportunities',
  profileImage: '/images/portrait-placeholder.svg',
  email: '',
  formEndpoint: '',
  about: [
    'A little more about your professional background: the experience you bring, the challenges you enjoy, and the perspective you have developed along the way.',
    'Share what matters to you in your work and the kind of people or teams you enjoy collaborating with. Keep it personal, specific, and unmistakably yours.',
  ],
  skills: [
    { category: 'Your discipline', items: ['Add a skill', 'Add a skill', 'Add a skill'] },
    { category: 'Tools & technology', items: ['Add a tool', 'Add a tool', 'Add a tool'] },
    { category: 'How you work', items: ['Add a strength', 'Add a strength', 'Add a strength'] },
  ],
  projects: [
    {
      number: '01',
      name: 'Project name',
      description: 'Replace this with the challenge, your contribution, and the outcome.',
      image: '/images/project-one.svg',
      imageAlt: 'Illustrated project preview placeholder',
      category: 'Category · Year',
      technologies: ['Add technologies'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      number: '02',
      name: 'Project name',
      description: 'A concise account of what you made, who it helped, and why it mattered.',
      image: '/images/project-two.svg',
      imageAlt: 'Illustrated project preview placeholder',
      category: 'Category · Year',
      technologies: ['Add technologies'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      number: '03',
      name: 'Project name',
      description: 'Highlight your role and a meaningful result from another piece of work.',
      image: '/images/project-three.svg',
      imageAlt: 'Illustrated project preview placeholder',
      category: 'Category · Year',
      technologies: ['Add technologies'],
      githubUrl: '',
      liveUrl: '',
    },
  ],
  experience: [
    {
      role: 'Your role or title',
      organization: 'Company or organization',
      period: 'Year – Present',
      description: 'Add a sentence about your contribution, focus, or most meaningful result.',
    },
    {
      role: 'Previous role or title',
      organization: 'Company or organization',
      period: 'Year – Year',
      description: 'Add a sentence that gives context to this experience and your impact.',
    },
  ],
  education: [
    {
      qualification: 'Degree or qualification',
      institution: 'Institution name',
      period: 'Year – Year',
      detail: 'Optional focus, distinction, or relevant detail.',
    },
  ],
  achievements: [
    { title: 'Certification or achievement', organization: 'Issuing organization', year: 'Year' },
    { title: 'Certification or achievement', organization: 'Issuing organization', year: 'Year' },
  ],
  socials: [
    { label: 'LinkedIn', url: '' },
    { label: 'GitHub', url: '' },
    { label: 'Dribbble', url: '' },
  ],
}
