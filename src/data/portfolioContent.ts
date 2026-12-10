/**
 * ============================================================================
 * EIFA MIRZA PORTFOLIO — CENTRALIZED EDITABLE CONTENT
 * ============================================================================
 * Update photographs, copy, speaking events, and phone contact details
 * here without touching layout components.
 * ============================================================================
 */

export interface GalleryItem {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  caption: string;
  placeholderNote?: string;
  src: string;
  alt: string;
  objectPositionClass?: string;
}

export interface SpeakingEventPlaceholder {
  id: string;
  title: string;
  venue: string;
  format: string;
  dateLabel: string;
}

export const SITE_PROFILE = {
  // EDITABLE: Primary identity and headlines
  name: 'Eifa Mirza',
  subtitle: 'Educator | Author | Singer',
  heroHeadline:
    'Empowering minds, inspiring confidence, and making learning meaningful.',
  heroIntro:
    'An educator at heart, a writer by craft, and a speaker driven by clarity and warmth—devoted to helping learners discover their voice, embrace curiosity, and grow with quiet confidence.',
  // Enhanced 4K studio portrait with clean neutral backdrop
  heroPortraitSrc: '/src/assets/images/eifa_mirza_studio_portrait_1796907400768.jpg',
  heroPortraitAlt: 'Studio portrait of Eifa Mirza smiling warmly',
  heroPortraitCaption: 'Eifa Mirza · Educator, Author & Motivational Speaker',

  // EDITABLE: Direct Phone & WhatsApp contact details
  contact: {
    phoneDisplay: '78275 90206',
    phoneHref: '+917827590206',
    whatsappNumber: '917827590206',
  },
};

export const HORIZONTAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'frame-01',
    indexLabel: '01 / 04',
    title: 'Portrait Study',
    category: 'Personal Portrait',
    caption: 'Warmth, composure, and presence—bringing human connection to every room.',
    src: '/src/assets/images/eifa_mirza_studio_portrait_1796907400768.jpg',
    alt: 'Studio portrait of Eifa Mirza smiling warmly',
    objectPositionClass: 'object-top',
  },
  {
    id: 'frame-02',
    indexLabel: '02 / 04',
    title: 'With Her Students',
    category: 'Classroom & Mentorship',
    caption: 'Real classroom moments—building trust, curiosity, and shared joy in learning.',
    src: '/assets/aistudio/938742571_4257613241211564_9008481839256166111_n_d3d9abd0.jpg',
    alt: 'Eifa Mirza smiling in the classroom alongside her students',
    objectPositionClass: 'object-[50%_45%]',
  },
  {
    id: 'frame-03',
    indexLabel: '03 / 04',
    title: 'The Learning Desk',
    category: 'Teaching & Preparation',
    caption: 'Turning complex ideas into clear, structured conversations for every student.',
    placeholderNote: 'Editorial study — Replaceable with additional classroom photos',
    src: '/src/assets/images/gallery_teaching_desk_1796906613382.jpg',
    alt: 'Warm sunlit wooden study desk with open linen notebook and brass fountain pen',
    objectPositionClass: 'object-center',
  },
  {
    id: 'frame-05',
    indexLabel: '04 / 04',
    title: 'Voice & Melody',
    category: 'Music & Singing',
    caption: 'Singing as a personal sanctuary—where rhythm meets expression.',
    placeholderNote: 'Editorial study — Replaceable with singing studio photos',
    src: '/src/assets/images/gallery_acoustic_corner_1796906614046.jpg',
    alt: 'Minimalist acoustic corner with brushed-brass microphone and staff notebook',
    objectPositionClass: 'object-center',
  },
];

export const ABOUT_SECTION = {
  eyebrow: 'About Eifa Mirza',
  headline: 'A teacher by calling, a writer by instinct, and a voice that encourages.',
  paragraphs: [
    'At the heart of everything Eifa Mirza does is a genuine love for teaching. She believes education is not merely the transfer of syllabus notes, but the quiet art of helping another person trust their own mind.',
    'Beyond the classroom, she expresses her ideas through writing—shaping reflections and thoughts with clarity and care. Fluent in English and deeply appreciative of thoughtful communication, she finds joy in turning abstract thoughts into words that resonate.',
    'Whether guiding students through difficult concepts, speaking to motivate audiences toward steady self-belief, or unwinding through the personal joy of singing, she brings warmth, curiosity, and undivided attention to every pursuit.',
  ],
  pillars: [
    {
      number: '01',
      title: 'Genuine Love for Teaching',
      detail: 'Dedicated to patient mentorship, conceptual clarity, and nurturing confident learners.',
    },
    {
      number: '02',
      title: 'Expressing Ideas Through Words',
      detail: 'Crafting thoughtful prose and reflections rooted in lived insight and curiosity.',
    },
    {
      number: '03',
      title: 'Motivating & Inspiring',
      detail: 'Speaking with honesty and warmth to help individuals recognise their own potential.',
    },
    {
      number: '04',
      title: 'Fluent Communication & Song',
      detail: 'Articulate in English expression, paired with a personal love for singing and melody.',
    },
  ],
};

export const TEACHING_PHILOSOPHY = {
  quote:
    'Every student has the potential to grow. The right guidance can make all the difference.',
  principles: [
    {
      index: '01',
      title: 'Making Difficult Concepts Easier',
      description: 'Turning complex topics into clear, relatable steps.',
    },
    {
      index: '02',
      title: 'Building Student Confidence',
      description: 'Encouraging learners to ask questions without hesitation.',
    },
    {
      index: '03',
      title: 'Curiosity & Independent Thinking',
      description: 'Moving beyond memorisation toward genuine understanding.',
    },
    {
      index: '04',
      title: 'Positive Learning Environment',
      description: 'A calm, respectful space where steady progress feels rewarding.',
    },
    {
      index: '05',
      title: 'Becoming Better Learners',
      description: 'Building reading, writing, and thinking habits that last.',
    },
  ],
};

export const SPEAKING_SECTION = {
  eyebrow: 'Motivational Speaking',
  headline: 'Words that steady the mind and awaken quiet resolve.',
  approach:
    'Eifa’s speaking style blends the clarity of an educator with genuine human warmth. Rather than relying on theatrical slogans, she connects through grounded stories, thoughtful questions, and practical perspective—leaving listeners encouraged to think clearly and act with confidence.',
  themes: [
    'Building authentic confidence in students and young adults',
    'Cultivating curiosity, communication, and clarity of thought',
    'Turning everyday setbacks into resilient learning habits',
  ],
  quotes: [
    'Confidence is rarely loud; it is the quiet assurance that you are willing to learn.',
    'The right question asked at the right moment can reshape how someone sees their future.',
  ],
  events: [
    {
      id: 'event-1',
      title: 'Student Motivation & Clarity Session',
      venue: 'Editable Institution / Auditorium Name',
      format: 'Keynote & Interactive Q&A',
      dateLabel: 'Date & City Placeholder',
    },
    {
      id: 'event-2',
      title: 'Workshop on Confident Communication',
      venue: 'Editable Campus / Seminar Hall',
      format: 'Youth & Educator Workshop',
      dateLabel: 'Date & City Placeholder',
    },
  ] as SpeakingEventPlaceholder[],
};

export const MUSIC_SECTION = {
  eyebrow: 'A Personal Note · Music & Singing',
  headline: 'Where words rest, melody speaks.',
  description:
    'Alongside teaching and writing, singing remains one of Eifa Mirza’s dearest personal joys. Melody offers a quiet space for reflection, expression, and emotional balance—reminding her that communication is as much about tone and feeling as it is about language.',
  imageSrc: '/src/assets/images/gallery_acoustic_corner_1796906614046.jpg',
  imageAlt: 'Quiet acoustic corner with warm-toned microphone and music staff notebook',
  archiveTitle: 'Recordings & Acoustic Notes',
  archiveStatus:
    'Selected vocal recordings and acoustic performances may be added here in the future with Eifa’s permission.',
};

export const COACHING_SECTION = {
  eyebrow: 'Coaching & Classes',
  headline: 'Direct Guidance & Mentorship',
  description:
    'For coaching, classes, and personal mentorship with Eifa Mirza, please connect directly by phone or WhatsApp.',
};
