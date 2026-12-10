/**
 * ============================================================================
 * EIFA MIRZA PORTFOLIO — CENTRALIZED EDITABLE CONTENT
 * ============================================================================
 * Every section carries distinct, non-repetitive information written in the
 * first person.
 * ============================================================================
 */

export interface StoryCloudItem {
  id: string;
  number: string;
  label: string;
  category: string;
  headline: string;
  detail: string;
  floatDuration: number;
  floatDelay: number;
  floatY: number;
  floatX: number;
  depth: number;
  offsetClass: string;
}

export interface PassionItem {
  number: string;
  title: string;
  summary: string;
}

export const SITE_PROFILE = {
  name: 'Eifa Mirza',
  subtitle: 'Educator · Public Speaking Coach · Writer',
  heroHeadline:
    'Empowering minds, inspiring confidence, and giving voice to ideas that matter.',
  heroIntro:
    'Welcome to my portfolio—a closer look at my work in education, communication, and the causes that shape my writing.',
  portraitSrc: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_7.51.40_PM_fd48253c.jpeg',
  portraitAlt: 'Portrait of Eifa Mirza holding a book',

  contact: {
    email: 'eifamirza23@gmail.com',
    emailHref: 'mailto:eifamirza23@gmail.com',
  },
};

export const STORY_CLOUDS: StoryCloudItem[] = [
  {
    id: 'cloud-curiosity',
    number: '01',
    label: 'Journalism at Heart',
    category: 'Mindset',
    headline: 'Every meaningful story starts with honest curiosity.',
    detail:
      'What draws me toward journalism is the responsibility to look closer, ask thoughtful questions, and give fair space to perspectives that often go unheard.',
    floatDuration: 6.2,
    floatDelay: 0,
    floatY: -9,
    floatX: 5,
    depth: 1.2,
    offsetClass: 'lg:mt-2',
  },
  {
    id: 'cloud-listening',
    number: '02',
    label: 'Listening First',
    category: 'Approach',
    headline: 'Good communication begins long before anyone speaks.',
    detail:
      'Whether in a classroom or a conversation, I believe listening closely to people’s lived experiences is what makes words genuine and worth hearing.',
    floatDuration: 7.0,
    floatDelay: 0.6,
    floatY: -11,
    floatX: -6,
    depth: 0.9,
    offsetClass: 'lg:mt-8',
  },
  {
    id: 'cloud-confidence',
    number: '03',
    label: 'Steady Confidence',
    category: 'Coaching',
    headline: 'Confidence is built one clear thought at a time.',
    detail:
      'Helping hesitant speakers organize what they care about—and seeing them realize their own voice matters—is what I enjoy most about coaching.',
    floatDuration: 6.6,
    floatDelay: 1.1,
    floatY: -8,
    floatX: 6,
    depth: 1.35,
    offsetClass: 'lg:-mt-1',
  },
  {
    id: 'cloud-pages',
    number: '04',
    label: 'Quiet Pages',
    category: 'Reflection',
    headline: 'Writing helps me slow down and think clearly.',
    detail:
      'Away from fast noise, drafting blogs and personal reflections lets me examine everyday moments and turn ideas into clear, readable language.',
    floatDuration: 7.4,
    floatDelay: 0.3,
    floatY: -10,
    floatX: -5,
    depth: 1.0,
    offsetClass: 'lg:mt-6',
  },
  {
    id: 'cloud-dialogue',
    number: '05',
    label: 'Open Debate',
    category: 'Perspective',
    headline: 'Constructive dialogue turns disagreement into understanding.',
    detail:
      'Stepping into Model United Nations rooms taught me how preparation, calm diplomacy, and global awareness help young people tackle serious issues together.',
    floatDuration: 6.8,
    floatDelay: 0.9,
    floatY: -10,
    floatX: 4,
    depth: 1.15,
    offsetClass: 'lg:mt-5',
  },
  {
    id: 'cloud-fairness',
    number: '06',
    label: 'Voice for Justice',
    category: 'Values',
    headline: 'Words carry purpose when they stand for fairness.',
    detail:
      'I care about using speaking and writing not just to sound polished, but to question unfairness and encourage empathy and positive social change.',
    floatDuration: 6.4,
    floatDelay: 0.5,
    floatY: -12,
    floatX: 5,
    depth: 1.25,
    offsetClass: 'lg:-mt-2',
  },
  {
    id: 'cloud-growth',
    number: '07',
    label: 'Student Growth',
    category: 'Teaching Belief',
    headline: 'Every learner grows with patience and the right guidance.',
    detail:
      'In my teaching, I focus on breaking down difficult ideas gently so students feel safe to ask questions and think for themselves.',
    floatDuration: 7.2,
    floatDelay: 1.4,
    floatY: -8,
    floatX: -6,
    depth: 0.85,
    offsetClass: 'lg:mt-7',
  },
  {
    id: 'cloud-singing',
    number: '08',
    label: 'Joy of Singing',
    category: 'Personal Note',
    headline: 'Outside work, singing brings me quiet joy.',
    detail:
      'Alongside teaching and writing, singing is my personal creative space—a simple way to unwind and connect with melody and feeling.',
    floatDuration: 7.6,
    floatDelay: 1.2,
    floatY: -9,
    floatX: -4,
    depth: 1.05,
    offsetClass: 'lg:mt-1',
  },
];

export const ABOUT_EXPERIENCE = {
  eyebrow: 'About & Experience',
  headline: 'My journey in teaching, coaching, and aiming for journalism.',
  storyParagraphs: [
    'I want to become a journalist—an ambition rooted in my desire to explore people’s real-life experiences and speak up for justice and social causes.',
    'Today, that same drive shapes my everyday work. With 2–3 years of teaching experience alongside my role as a part-time public speaking coach, I help learners build independent thought and express their ideas with clarity.',
  ],
  experienceCards: [
    {
      label: 'Teaching Experience',
      value: '2–3 Years in Education',
      note: 'Guiding students over 2–3 years to strengthen comprehension, curiosity, and self-assurance.',
    },
    {
      label: 'Current Role',
      value: 'Part-Time Public Speaking Coach',
      note: 'Working with learners on structured thinking, vocal presence, and confident delivery.',
    },
  ],
};

export const PASSIONS_ACHIEVEMENTS = {
  eyebrow: 'Passions & Focus Areas',
  headline: 'Writing, Speaking, MUN & Social Causes',
  intro:
    'Beyond my day-to-day teaching and coaching, these four areas capture how I put ideas into action.',
  items: [
    {
      number: '01',
      title: 'Writing & Blogging',
      summary:
        'Publishing thoughtful reflections and articles that explore everyday life, learning, and human perspectives.',
    },
    {
      number: '02',
      title: 'Public Speaking',
      summary:
        'Practicing clear, persuasive communication and mentoring students to speak without fear.',
    },
    {
      number: '03',
      title: 'Model United Nations (MUN)',
      summary:
        'Participated in Model United Nations conferences, developing skills in leadership, diplomacy, and global discussion.',
    },
    {
      number: '04',
      title: 'Social Causes',
      summary:
        'Raising my voice for fairness and justice while highlighting real-life stories that inspire positive change.',
    },
  ] as PassionItem[],
};

export const COPYRIGHT_NOTICE =
  'All content on this website is my original work and must not be copied, captured, or reproduced without my permission.';
