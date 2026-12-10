export interface CV {
  basics: Basics;
  work: Array<Work>;
  volunteer: Array<Volunteer>;
  education: Array<Education>;
  awards: Array<Awards>;
  certificates: Array<Certificates>;
  publications: Array<Publications>;
  skills: Array<Skills>;
  languages: Array<Languages>;
  interests: Array<Interests>;
  references: Array<References>;
  projects: Array<Projects>;
}

interface Basics {
  name: string;
  label: string;
  /** Optional one-line focus statement rendered under `label` in the Hero. */
  tagline?: string;
  image: string;
  email: string;
  phone: string;
  url: string;
  summary: string;
  location: Location;
  profiles: Array<Profiles>;
}

interface Location {
  address: string;
  postalCode: string;
  city: string;
  countryCode: string;
  region: string;
}

interface Profiles {
  network: string;
  username: string;
  url: string;
}

interface Work {
  name: string;
  position: string;
  url?: string;
  location?: string;
  location_type?: string;
  certificate?: {
    label: string;
    url: string;
  };
  startDate: DateStr;
  endDate: DateStr | null;
  summary?: string;
  highlights?: Array<string>;
  responsibilities?: Array<string>;
  achievements?: Array<string>;
  skills?: Array<string>;
}

type DateStr = `${string}-${string}-${string}`;

interface Volunteer {
  name?: string;
  organization?: string;
  position: string;
  url?: string;
  location?: string;
  location_type?: string;
  certificate?: {
    label: string;
    url: string;
  };
  startDate: DateStr;
  endDate: DateStr | null;
  summary?: string | Array<string>;
  highlights?: Array<string>;
  responsibilities?: Array<string>;
  achievements?: Array<string>;
  featuredWorks?: Array<string>;
  skills?: Array<string>;
}

interface Skills {
  name: string;
  level: string;
  keywords: Array<string>;
}

interface Awards {
  title: string;
  date: string;
  awarder: string;
  summary: string;
}

interface Certificates {
  name: string;
  date: DateStr;
  issuer: string;
  url: string;
}

interface Publications {
  /** Paper title; links to `url`. */
  name: string;
  /** In paper order; the entry equal to `basics.name` is emphasised. */
  authors: Array<string>;
  /** Conference or journal, with location, e.g. "ICICT 2027, London, UK". */
  venue: string;
  /** Proceedings series, e.g. "Springer LNNS". */
  publisher: string;
  /** Publication state, e.g. "Accepted for Oral Presentation". */
  status: string;
  /** Presentation or publication date; rendered as "Feb. 2027". */
  releaseDate: DateStr;
  /** The paper itself (self-archived PDF or DOI). */
  url: string;
  /** One-sentence plain-language contribution. */
  summary: string;
  /** Evidence links, rendered like Work/Volunteer `certificate`. */
  links: Array<{ label: string; url: string }>;
}

interface Education {
  institution: string;
  url: string;
  area: string;
  studyType: string;
  startDate: DateStr;
  endDate: DateStr;
  score: string;
  courses: Array<string>;
  location?: string;
  /**
   * When present, the completed ECTS credits for this degree are fetched live
   * from Koski and rendered as ", {completed}/{total} ECTS cr" after the area.
   */
  liveEcts?: {
    total: number;
  };
}

interface Languages {
  language: Language;
  fluency: string;
  /**
   * Optional formal coursework behind the fluency claim. When present, one muted
   * meta line renders under the language:
   * "{institution} • {courses}, {ects} ECTS cr • {classification.label} ↗"
   */
  studies?: LanguageStudies;
}

interface LanguageStudies {
  /** Teaching unit that awarded the credits. */
  institution: string;
  /** Completed course range as named on the transcript, e.g. "Finnish 1–6". */
  courses: string;
  /** ECTS credits earned; rendered as "{ects} ECTS cr", the unit Education uses. */
  ects: number;
  /**
   * Official classification of the study attainment (label), linked to the
   * institution's overview page for that study category, which lists the courses
   * (url). Rendered as the evidence link (muted label + hue arrow), the same
   * shape as Work/Volunteer `certificate`.
   */
  classification: {
    label: string;
    url: string;
  };
}

type Language =
  | "Spanish"
  | "English"
  | "German"
  | "France"
  | "Italian"
  | "Korean"
  | "Portuguese"
  | "Chinese"
  | "Arabic"
  | "Dutch"
  | "Finnish"
  | "Russian"
  | "Turkish"
  | "Hindi"
  | "Bengali"
  | string;

interface Projects {
  name: string;
  isActive: boolean;
  description: string;
  highlights: Highlight;
  url: string;
  github?: string;
}

interface Interests {
  name: string;
}

interface References {
  name: string;
  reference: string;
}

type Highlight = Array<String>;
