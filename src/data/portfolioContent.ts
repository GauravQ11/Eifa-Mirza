export interface ExperienceEntry {
  index: string;
  label: string;
  title: string;
  detail: string;
}

export interface FocusArea {
  index: string;
  title: string;
  category: string;
  summary: string;
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#focus' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SITE_PROFILE = {
  name: 'Eifa Mirza',
  subtitle: 'Educator · Writer · Speaker',
  heroHeadline:
    'Empowering minds, inspiring confidence, and giving voice to ideas that matter.',
  heroIntro:
    'I am an educator and writer working toward journalism—guided by curiosity, honest dialogue, and a commitment to meaningful social change.',
  portraitSrc: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_7.51.40_PM_fd48253c.jpeg',
  portraitAlt: 'Portrait of Eifa Mirza holding a book',
  portraitPlateLabel: 'Plate 01 · Reading & Reflection',
  contact: {
    email: 'eifamirza23@gmail.com',
    emailHref: 'mailto:eifamirza23@gmail.com',
  },
};

export const ABOUT_EXPERIENCE = {
  eyebrow: 'About & Experience',
  headline: 'Two to three years of teaching, and working toward journalism.',
  paragraphs: [
    'I want to become a journalist—drawn by my love for listening to people’s real-life experiences, writing with clarity, and raising my voice for justice and meaningful social issues.',
    'Today, that purpose lives in my work in education. Across 2–3 years of teaching and mentorship, I help learners think independently, organize their ideas, and express themselves with quiet self-assurance.',
  ],
  ledger: [
    {
      index: '01',
      label: 'Teaching & Mentorship',
      title: '2–3 Years of Teaching Experience',
      detail:
        'Helping students build clear understanding, ask thoughtful questions, and grow at their own pace.',
    },
    {
      index: '02',
      label: 'Aspiration',
      title: 'Future Journalist',
      detail:
        'Committed to attentive listening, real-life storytelling, and speaking up for fairness and positive change.',
    },
  ] as ExperienceEntry[],
};

export const FOCUS_AREAS = {
  eyebrow: 'Writing, Speaking & Dialogue',
  headline: 'Where Ideas Meet Voice',
  intro:
    'Alongside teaching, these pursuits reflect how I write, engage in debate, and connect with human stories.',
  items: [
    {
      index: '01',
      title: 'Writing & Blogging',
      category: 'Reflective Prose',
      summary:
        'Drafting blogs and essays that turn everyday observations, conversations, and personal reflections into clear, thoughtful writing.',
    },
    {
      index: '02',
      title: 'Public Speaking',
      category: 'Voice & Clarity',
      summary:
        'Practicing spoken expression and helping others trust their perspective and communicate with poise.',
    },
    {
      index: '03',
      title: 'Model United Nations (MUN)',
      category: 'Global Discussion',
      summary:
        'Participated in Model United Nations conferences—sharpening my interest in diplomacy, leadership, structured debate, and global issues.',
    },
    {
      index: '04',
      title: 'Real-Life Stories & Social Causes',
      category: 'Justice & Empathy',
      summary:
        'Listening closely to people’s lived experiences and raising my voice for fairness, dignity, and constructive social change.',
    },
  ] as FocusArea[],
  personalNote: {
    label: 'Personal Note',
    title: 'Singing',
    detail:
      'Outside teaching and writing, I love singing as a quiet personal creative outlet.',
  },
};

export const CONTACT_INFO = {
  eyebrow: 'Contact',
  headline: 'Connect with Me',
  intro:
    'For talks, writing collaborations, or educational guidance, feel free to write to me directly.',
};

export const COPYRIGHT_NOTICE =
  'All photographs, writing, and content on this website are my original work and must not be copied, reproduced, edited, or processed with AI without my permission.';
