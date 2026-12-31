export type Project = {
  number: string
  name: string
  description: string
  contribution: string
  outcome: string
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
  profileImageAlt: string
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
  name: 'Pujan',
  initials: 'P',
  headline: 'Computing Student | Aspiring Software Developer',
  introduction:
    'A computing student exploring how software, data, and connected technology can solve practical problems.',
  location: 'Informatics College Pokhara',
  availability: 'BSc (Hons) Computing',
  profileImage: '/images/portrait-placeholder.svg',
  profileImageAlt: 'Editable profile image placeholder for Pujan',
  email: '',
  formEndpoint: '',
  about: [
    'I’m pursuing a BSc (Hons) in Computing at Informatics College Pokhara. My studies and practical projects are helping me build a foundation in software development and problem-solving.',
    'I’m interested in programming, web technologies, databases, and emerging technologies. I’m keen to keep learning, grow my technical skills, and work towards a career in the IT industry.',
  ],
  skills: [
    { category: 'Programming languages', items: ['Add languages used'] },
    { category: 'Web development', items: ['Add confirmed technologies'] },
    { category: 'Database technologies', items: ['Add databases used'] },
    { category: 'Software development', items: ['Add methods or concepts'] },
    { category: 'Tools & technologies', items: ['Add tools used'] },
    { category: 'IoT & emerging technologies', items: ['Add relevant experience'] },
  ],
  projects: [
    {
      number: '01',
      name: 'Hardware Inventory Management System',
      description:
        'An academic project category. Add a verified overview of the inventory workflow and the problem it addresses.',
      contribution:
        'Describe your confirmed responsibilities. For group work, distinguish your own contribution from the team’s.',
      outcome: 'Add a verified result, demonstration, or key learning.',
      image: '/images/project-one.svg',
      imageAlt: 'Illustrative inventory dashboard placeholder, not a project screenshot',
      category: 'Academic project · details to confirm',
      technologies: ['Add confirmed technologies'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      number: '02',
      name: 'Advanced Bus Route Management Application',
      description:
        'An academic project category. Add a verified summary of its route-management features and intended users.',
      contribution:
        'Describe your confirmed responsibilities. For group work, distinguish your own contribution from the team’s.',
      outcome: 'Add a verified result, demonstration, or key learning.',
      image: '/images/project-two.svg',
      imageAlt: 'Illustrative bus route interface placeholder, not a project screenshot',
      category: 'Academic project · details to confirm',
      technologies: ['Add confirmed technologies'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      number: '03',
      name: 'Chakra Bir — Robotic Goalkeeper IoT Project',
      description:
        'An IoT project category. Add a verified overview of the robotic goalkeeper and its confirmed hardware and software context.',
      contribution:
        'Describe your confirmed responsibilities. For group work, distinguish your own contribution from the team’s.',
      outcome: 'Add a verified result, demonstration, or key learning.',
      image: '/images/project-three.svg',
      imageAlt: 'Illustrative robotics project placeholder, not a project photograph',
      category: 'IoT project · details to confirm',
      technologies: ['Add confirmed technologies'],
      githubUrl: '',
      liveUrl: '',
    },
  ],
  experience: [
    {
      role: 'Internship experience (if applicable)',
      organization: 'Add confirmed organization',
      period: 'Add confirmed dates',
      description:
        'Add verified responsibilities and skills developed, or remove this entry if there is no internship to include.',
    },
  ],
  education: [
    {
      qualification: 'BSc (Hons) Computing',
      institution: 'Informatics College Pokhara',
      period: 'Add confirmed study dates',
      detail: 'Add verified academic details or a relevant area of study.',
    },
  ],
  achievements: [
    {
      title: 'Add a verified achievement, certification, workshop, or training',
      organization: 'Add issuing organization',
      year: 'Add year',
    },
  ],
  socials: [
    { label: 'GitHub', url: '' },
    { label: 'LinkedIn', url: '' },
  ],
}
