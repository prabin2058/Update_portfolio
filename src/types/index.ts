export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  shortBio: string;
  /** Live address of the site, with no trailing slash. The one URL search engines should index. */
  url: string;
  /** Where Prabin is based; used in search metadata. */
  location: {
    /** Optional; add it to show the city in search metadata. */
    city?: string;
    country: string;
  };
  email: string;
  /** Phone number as shown on the site. */
  phone: string;
  whatsapp: {
    /** International format, digits only, no "+" or spaces (Nepal = 977...). */
    number: string;
    /** Pre-filled text in the visitor's WhatsApp chat. */
    message: string;
  };
  socials: {
    github: string;
    linkedin: string;
  };
  navLinks: NavLink[];
  skills: {
    category: string;
    subtitle: string;
    /** Optional looping video shown at the top of the skill card. */
    video?: {
      mp4: string;
      webm?: string;
      poster?: string;
    };
    technologies: {
      name: string;
      iconName?: string;
    }[];
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: 'Web Development' | 'Data Visualization' | 'Mobile';
  imageUrl: string;
  /** Looping preview video for the card header: MP4, optional smaller WebM, and a poster frame. */
  videoUrl?: string;
  videoWebmUrl?: string;
  videoPosterUrl?: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

/** One screen in a case study gallery. Width/height are the image's real pixel size. */
export interface CaseStudyImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

/** Long-form write-up shown at /projects/[id]. Keyed by ProjectItem.id. */
export interface CaseStudy {
  /** One sentence shown under the title. */
  tagline: string;
  /** Quick facts row at the top of the page. */
  facts: {
    role: string;
    type: string;
    platform: string;
    focus: string;
  };
  overview: string;
  problem: string;
  goals: string[];
  responsibilities: string[];
  features: { title: string; description: string }[];
  /** How a request or user action flows through the system, in order. */
  architecture: { title: string; description: string }[];
  challenges: { challenge: string; solution: string }[];
  stackGroups: { label: string; items: string[] }[];
  /** "phone" shows narrow mobile screens side by side; "desktop" shows wide screens. */
  galleryLayout: "phone" | "desktop";
  gallery: CaseStudyImage[];
  outcomes: string[];
  learnings: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}
