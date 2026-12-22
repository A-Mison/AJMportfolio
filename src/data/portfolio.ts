export type ProjectFormat = 'Short-Form' | 'Long-Form';
export type PortfolioFilter = 'All Projects' | 'Short-Form' | 'Long-Form';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  format: ProjectFormat;
  categoryLabel: string;
  filterTags: Exclude<PortfolioFilter, 'All Projects'>[];
  duration: string;
  timecodeLengthSec: number;
  description: string;
  editorialFocus: string[];
  thumbnailUrl?: string;
  /**
   * Google Drive share or embed link for this project
   * (e.g., 'https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing'
   * or 'https://drive.google.com/file/d/YOUR_FILE_ID/preview').
   */
  googleDriveUrl: string | null;
  /**
   * Optional direct MP4/WebM fallback URL if not using Google Drive.
   */
  videoUrl: string | null;
  motif: 'product' | 'interview' | 'fitness' | 'noir' | 'documentary' | 'creator' | 'farm' | 'event';
  accentTint: string;
}

/**
 * Extracts a Google Drive file ID from common share/view/preview URLs
 * and returns a safe canonical /preview embed URL.
 */
export function extractGoogleDriveFileId(input: string | null | undefined): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  const filePathMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})/);
  if (filePathMatch?.[1]) return filePathMatch[1];

  const queryIdMatch = trimmed.match(/drive\.google\.com\/(?:open|uc)\?[^#]*\bid=([a-zA-Z0-9_-]{10,})/);
  if (queryIdMatch?.[1]) return queryIdMatch[1];

  if (/^[a-zA-Z0-9_-]{10,}$/.test(trimmed)) return trimmed;

  return null;
}

export function getGoogleDriveEmbedUrl(input: string | null | undefined): string | null {
  const fileId = extractGoogleDriveFileId(input);
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : null;
}

export function getGoogleDriveViewUrl(input: string | null | undefined): string | null {
  const fileId = extractGoogleDriveFileId(input);
  return fileId ? `https://drive.google.com/file/d/${fileId}/view` : null;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  iconName: 'smartphone' | 'film' | 'megaphone' | 'sparkles';
}

export interface SoftwareTool {
  id: string;
  name: string;
  role: string;
  description: string;
  monogram: string;
  brandColor: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'Allen Mison',
  roleTitle: 'Video Editor & Visual Storyteller',
  availabilityText: 'Available for freelance projects',
  profileImage: '/src/assets/images/profile.jpg', 
  studioImage: '/src/assets/images/editing.jpg',
  contact: {
    name: 'Allen Mison',
    email: 'obliteratedimagination@gmail.com',
  },
  socials: [
    {
      label: 'Facebook',
      handle: 'Facebook / Professional Page',
      href: 'https://www.facebook.com/allen.mison.7',
    },
    {
      label: 'Instagram',
      handle: 'Instagram / Creative Works',
      href: 'https://www.instagram.com/allen_visualz/',
    },
    {
      label: 'OnlineJobs.ph',
      handle: 'OnlineJobs.ph / Job Seeker Profile',
      href: 'https://v2.onlinejobs.ph/jobseekers/info/4846986',
    },
    {
      label: 'LinkedIn',
      handle: 'LinkedIn Profile',
      href: 'https://www.linkedin.com/in/allen-j-mison-aa824b3a6/',
    },
  ],
};

export const ABOUT_STRENGTHS = [
  {
    number: '01',
    title: 'Storytelling First',
    description: 'Every cut, pause, and sound cue serves a clear narrative purpose rather than filler.',
  },
  {
    number: '02',
    title: 'Attention to Detail',
    description: 'Frame-accurate pacing, clean transitions, balanced audio levels, and consistent visual tone.',
  },
  {
    number: '03',
    title: 'Audience Engagement',
    description: 'Structured openings and visual momentum built to hold viewer retention from the first frame.',
  },
  {
    number: '04',
    title: 'Continuous Improvement',
    description: 'Actively refining workflows, pacing rhythms, and modern post-production techniques.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Short-Form Video Editing',
    summary:
      'High-retention vertical edits engineered to hook viewers within the first seconds and drive watch-through completion.',
    deliverables: [
      'Instagram Reels',
      'TikTok Videos',
      'YouTube Shorts',
      'UGC Advertisements',
      'Engaging captions & fast-paced editing',
    ],
    iconName: 'smartphone',
  },
  {
    number: '02',
    title: 'Long-Form Video Editing',
    summary:
      'Structured, story-driven edits with deliberate pacing, narrative arcs, and soundscapes that keep viewers invested.',
    deliverables: [
      'YouTube Videos',
      'Feature Stories',
      'Interviews',
      'Event Highlights',
      'Story-driven editing & pacing',
    ],
    iconName: 'film',
  },
  {
    number: '03',
    title: 'Brand & Promotional Videos',
    summary:
      'Polished brand and product edits built to highlight key details, communicate identity, and convert attention into action.',
    deliverables: [
      'Product Showcases',
      'Brand Videos',
      'Promotional Content',
      'Social Media Campaigns',
    ],
    iconName: 'megaphone',
  },
  {
    number: '04',
    title: 'Motion Graphics & Visual Enhancement',
    summary:
      'Custom typographic motion, clean compositing, and cinematic color enhancement that elevate raw footage.',
    deliverables: [
      'Animated Titles',
      'Motion Graphics',
      'Visual Effects',
      'Color Enhancement',
      'Creative Compositions',
    ],
    iconName: 'sparkles',
  },
];

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  'All Projects',
  'Short-Form',
  'Long-Form',
];

export const PROJECTS: ProjectItem[] = [
  // Short-Form Videos (11)
  {
    id: 'short-form-01',
    index: '01',
    title: 'Short-Form Edit 01',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1ENjxxQbNlr10i0Su-KqNqDf_M3IrIWX6/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-02',
    index: '02',
    title: 'Short-Form Edit 02',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1P4fpDEbDRCxbF5oOUYjnGtL9A2R-LPbL/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-03',
    index: '03',
    title: 'Short-Form Edit 03',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1qsK9Yo9YhTcdKgVW6LW2KaccukagdDor/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-04',
    index: '04',
    title: 'Short-Form Edit 04',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1L8FiH6-wor4qk1LJtc30zHh4HLPdDbJX/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-05',
    index: '05',
    title: 'Short-Form Edit 05',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1rdwOyb-lLioYrp6tNEpbgqOYYuJlddvo/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-06',
    index: '06',
    title: 'Short-Form Edit 06',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/17ijVnHNSA5m80fj5B5cJcXQtvYPyfOVd/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-07',
    index: '07',
    title: 'Short-Form Edit 07',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1Qz-CvzYW0uWp12ekBtXqfd1ndL4pYndd/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-08',
    index: '08',
    title: 'Short-Form Edit 08',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1mVrcqTAbbqrv0qr2HMOHariIEYbH1OJ_/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-09',
    index: '09',
    title: 'Short-Form Edit 09',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1L4hgp7w0rmlQZz3wt9sOEwdJfD62zKTc/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-10',
    index: '10',
    title: 'Short-Form Edit 10',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1_vlFjDufwScWPpLzLy_VeDDaBEkU_ZOS/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-11',
    index: '11',
    title: 'Short-Form Edit 11',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1l_rafD5Wodw6VaTiE29DWIBwQYozjzMJ/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  {
    id: 'short-form-12',
    index: '12',
    title: 'Short-Form Edit 12',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1qtKc_RpTFxwOJGEda3GDCmE0Z-65HoA3/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },

  {
    id: 'short-form-13',
    index: '13',
    title: 'Short-Form Edit 13',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1--FWUwhzpR7_TDGFXxioOMbsnhh_u78_/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },

    {
    id: 'short-form-14',
    index: '14',
    title: 'Short-Form Edit 14',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1EKA6__vAciBiBsNRIZZzUNLKPzN-aZPm/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
   {
    id: 'short-form-15',
    index: '15',
    title: 'Short-Form Edit 15',
    format: 'Short-Form',
    categoryLabel: 'Short-Form Video',
    filterTags: ['Short-Form'],
    duration: 'Vertical Reel',
    timecodeLengthSec: 30,
    description: 'Short-form vertical video edit built for fast pacing, clean cuts, and viewer retention.',
    editorialFocus: ['Vertical pacing', 'Sound design', 'Social-ready cut'],
    googleDriveUrl: 'https://drive.google.com/file/d/1zTrnr4RGehjAUUZ_14hWvDiXGj_Mq_lg/preview',
    videoUrl: null,
    motif: 'fitness',
    accentTint: '#FF5C35',
  },
  // Long-Form Videos (4)
  {
    id: 'long-form-01',
    index: '01',
    title: 'Long-Form Edit 01',
    format: 'Long-Form',
    categoryLabel: 'Long-Form Video',
    filterTags: ['Long-Form'],
    duration: 'Full Feature',
    timecodeLengthSec: 600,
    description: 'Story-driven long-form video edit focused on narrative pacing, smooth transitions, and clean audio balance.',
    editorialFocus: ['Narrative structure', 'Audio balancing', 'Color & pacing'],
    googleDriveUrl: 'https://drive.google.com/file/d/1FgK5retVknYzna-cn5pfuvGiXWqatNgY/preview',
    videoUrl: null,
    motif: 'farm',
    accentTint: '#9CB380',
  },
  {
    id: 'long-form-02',
    index: '02',
    title: 'Long-Form Edit 02',
    format: 'Long-Form',
    categoryLabel: 'Long-Form Video',
    filterTags: ['Long-Form'],
    duration: 'Full Feature',
    timecodeLengthSec: 600,
    description: 'Story-driven long-form video edit focused on narrative pacing, smooth transitions, and clean audio balance.',
    editorialFocus: ['Narrative structure', 'Audio balancing', 'Color & pacing'],
    googleDriveUrl: 'https://drive.google.com/file/d/1r4JFBuExsQCmuwMADwZD96tB92kNsR9e/preview',
    videoUrl: null,
    motif: 'farm',
    accentTint: '#9CB380',
  },
  {
    id: 'long-form-03',
    index: '03',
    title: 'Long-Form Edit 03',
    format: 'Long-Form',
    categoryLabel: 'Long-Form Video',
    filterTags: ['Long-Form'],
    duration: 'Full Feature',
    timecodeLengthSec: 600,
    description: 'Story-driven long-form video edit focused on narrative pacing, smooth transitions, and clean audio balance.',
    editorialFocus: ['Narrative structure', 'Audio balancing', 'Color & pacing'],
    googleDriveUrl: 'https://drive.google.com/file/d/1w4Wc8x0XzWW1VpRZeMv5vQT6TCSW9hlF/preview',
    videoUrl: null,
    motif: 'farm',
    accentTint: '#9CB380',
  },
  {
    id: 'long-form-04',
    index: '04',
    title: 'Long-Form Edit 04',
    format: 'Long-Form',
    categoryLabel: 'Long-Form Video',
    filterTags: ['Long-Form'],
    duration: 'Full Feature',
    timecodeLengthSec: 600,
    description: 'Story-driven long-form video edit focused on narrative pacing, smooth transitions, and clean audio balance.',
    editorialFocus: ['Narrative structure', 'Audio balancing', 'Color & pacing'],
    googleDriveUrl: 'https://drive.google.com/file/d/1Gb-vupYFL8WVIqJabq5K0ARXM3iD0rRY/preview',
    videoUrl: null,
    motif: 'farm',
    accentTint: '#9CB380',
  },
    {
    id: 'long-form-05',
    index: '05',
    title: 'Long-Form Edit 05',
    format: 'Long-Form',
    categoryLabel: 'Long-Form Video',
    filterTags: ['Long-Form'],
    duration: 'Full Feature',
    timecodeLengthSec: 600,
    description: 'Story-driven long-form video edit focused on narrative pacing, smooth transitions, and clean audio balance.',
    editorialFocus: ['Narrative structure', 'Audio balancing', 'Color & pacing'],
    googleDriveUrl: 'https://drive.google.com/file/d/1oOdKFQZPgcUfCUeq97WJb_6S0alqHLPI/preview',
    videoUrl: null,
    motif: 'farm',
    accentTint: '#9CB380',
  },
];

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  {
    id: 'premiere-pro',
    name: 'Adobe Premiere Pro',
    role: 'Primary Video Editing',
    description:
      'Professional video editing, storytelling, color correction, audio synchronization, and timeline management.',
    monogram: 'Pr',
    brandColor: '#9999FF',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    role: 'Short-Form Content',
    description:
      'Short-form content, trending editing styles, animated captions, social media effects, and fast-paced content.',
    monogram: 'Cc',
    brandColor: '#FFFFFF',
  },
  {
    id: 'adobe-firefly',
    name: 'Adobe Firefly',
    role: 'AI-Powered Creativity',
    description:
      'AI-assisted visual generation, creative assets, and image enhancement workflows.',
    monogram: 'Fi',
    brandColor: '#FF5C35',
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    role: 'Image Editing & Design',
    description:
      'Thumbnail creation, image manipulation, compositing, and graphic design.',
    monogram: 'Ps',
    brandColor: '#31A8FF',
  },
  {
    id: 'after-effects',
    name: 'Adobe After Effects',
    role: 'Motion Graphics & VFX',
    description:
      'Animated titles, motion graphics, visual effects, and creative compositions.',
    monogram: 'Ae',
    brandColor: '#C599FF',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Understanding the Vision',
    description:
      "Understanding the client's goals, target audience, preferred editing style, and project requirements.",
  },
  {
    number: '02',
    title: 'Footage Review & Organization',
    description:
      'Reviewing, organizing, and selecting the best footage to build a strong foundation for the edit.',
  },
  {
    number: '03',
    title: 'Editing & Storytelling',
    description:
      'Building the narrative through precise cuts, pacing, transitions, and carefully selected visuals.',
  },
  {
    number: '04',
    title: 'Visual & Audio Enhancement',
    description:
      'Applying color adjustments, sound design, music, motion graphics, and visual effects.',
  },
  {
    number: '05',
    title: 'Final Review & Delivery',
    description:
      'Reviewing the final output, applying revisions, and exporting the video in the required format.',
  },
];

export const WHY_WORK_WITH_ME = [
  {
    title: 'Story-Driven Editing',
    description: 'Every edit has a purpose—prioritizing meaningful narrative over simply assembling clips.',
  },
  {
    title: 'Versatile Editing Style',
    description: 'Adaptable craft spanning high-tempo social media reels to measured long-form storytelling.',
  },
  {
    title: 'Detail-Oriented',
    description: 'Focused attention to frame timing, sound transitions, pacing rhythm, and visual consistency.',
  },
  {
    title: 'Client-Focused',
    description: 'Clear communication, thoughtful responsiveness to feedback, and alignment with project goals.',
  },
  {
    title: 'Creative Problem-Solving',
    description: 'Finding inventive ways to draw maximum story and impact out of available footage and assets.',
  },
];
