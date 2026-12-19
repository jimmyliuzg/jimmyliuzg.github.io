export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
  link?: {
    text: string;
    href: string;
    suffix: string;
  };
  dotOpacityClass?: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  year: string;
}

export const skills: string[] = [
  'ML Operations (MLOps)',
  'Data Lifecycle Management',
  'Python & SQL Automation',
  'ADAS / AV Infrastructure',
  'Agile & Scrum Methodologies',
  'Regulatory Standards (NCAP)',
];

export const experience: ExperienceItem[] = [
  {
    period: '2026 — Present',
    role: 'Technical Program Manager, Onboard Systems',
    company: 'Waymo',
    summary:
      'Driving onboard data extraction and dataset release programs supporting autonomous vehicle development.',
  },
  {
    period: '2024 — 2026',
    role: 'Technical Program Manager, ML Operations',
    company: 'NVIDIA',
    summary:
      'Led end-to-end data delivery for Active Safety features, contributing to NCAP 5-star ratings on the ',
    link: {
      text: 'Mercedes-Benz 2026 CLA',
      href: 'https://blogs.nvidia.com/blog/drive-av-software-mercedes-benz-cla/',
      suffix:
        '. Improved labeling output quality from 30% yield to 90% via iterative process refinements.',
    },
    dotOpacityClass: 'opacity-80',
  },
  {
    period: '2022 — 2024',
    role: 'Technical Program Manager, AV Data Operations',
    company: 'NVIDIA',
    summary:
      'Managed global delivery of 13,000+ hours of driving data. Implemented P50/P90 uptime targets, yielding a 10% improvement in data output and reducing downtime by 30%.',
    dotOpacityClass: 'opacity-65',
  },
  {
    period: '2021 — 2022',
    role: 'Senior Data Collection Engineer',
    company: 'Magic Leap',
    summary:
      'Re-developed data collection pipelines for new workstreams, improving efficiency by 40%. Developed custom Python applications for hardware configuration and automated data tagging.',
    dotOpacityClass: 'opacity-45',
  },
  {
    period: '2020 — 2021',
    role: 'Data Collection Specialist',
    company: 'Amazon Lab126',
    summary:
      'Managed collection efforts for Alexa Q&A projects including Amazon Astro, Amazon Ring, and Amazon Echo.',
    dotOpacityClass: 'opacity-30',
  },
];

export const education: EducationItem = {
  degree: 'B.S. in Biological Sciences',
  school: 'University of California, Santa Barbara',
  year: '2018',
};
