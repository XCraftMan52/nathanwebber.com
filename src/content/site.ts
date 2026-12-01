export interface SocialLinks {
  email?: string;
  instagramPhoto?: string;
  instagramAthletics?: string;
  resume?: string;
}

export interface Education {
  school: string;
  degree: string;
  dates: string;
  highlights: string[];
}

export interface Experience {
  company: string;
  role: string;
  dates: string;
  bullets: string[];
  tags?: string[];
}

export interface Shot {
  title: string;
  caption: string;
  // Path under /public, e.g. "/photos/hammer-final.jpg". Leave empty to show a placeholder frame.
  src?: string;
  exif?: string;
  wide?: boolean;
  tall?: boolean;
}

export interface Award {
  title: string;
  org: string;
  year: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SiteContent {
  name: string;
  handle: string;
  // Optional full-bleed hero photo under /public, e.g. "/photos/hero.jpg"
  heroImage?: string;
  headline: string;
  roles: string[];
  location: string;
  currently: string;
  socials: SocialLinks;
  gallery: Shot[];
  experience: Experience[];
  activities: Experience[];
  awards: Award[];
  skills: SkillGroup[];
  education: Education[];
}

export const siteContent: SiteContent = {
  name: "Nathan Webber",
  handle: "Shots by Nate",
  headline: "Sports Photographer · Student-Athlete · Eagle Scout",
  roles: ["Sports Photographer", "All-American Hammer Thrower", "Eagle Scout (Vigil Honor)"],
  location: "Cumberland, RI",
  currently: "Booking varsity, tournament & senior night coverage",
  socials: {
    email: "mailto:nwebber2027@gmail.com",
    instagramPhoto: "https://instagram.com/shots.by.nate_",
    instagramAthletics: "https://instagram.com/webber_throws",
  },
  gallery: [
    { title: "Release", caption: "Varsity track & field", exif: "1/2000s · f/2.8 · ISO 800", wide: true },
    { title: "Under the Lights", caption: "Friday night football", exif: "1/1000s · f/2.8 · ISO 6400", tall: true },
    { title: "Senior Night", caption: "Senior ceremony portraits", exif: "1/250s · f/1.8 · ISO 400" },
    { title: "Finish Line", caption: "Invitational meet", exif: "1/3200s · f/4 · ISO 200" },
    { title: "Tip-Off", caption: "Varsity basketball", exif: "1/800s · f/2.8 · ISO 3200" },
    { title: "Tournament Day", caption: "Championship coverage", exif: "1/1600s · f/2.8 · ISO 500", wide: true },
  ],
  experience: [
    {
      company: "Shots by Nate (@shots.by.nate_) · Cumberland, RI",
      role: "Freelance Sports Photographer & Business Owner",
      dates: "2024–Present",
      bullets: [
        "Direct live-action sports photography coverage for varsity athletics, tournaments, and senior ceremonies.",
        "Guide clients through the entire process, including pre-event meetings and scope of work, shoot coordination, digital asset culling, and color grading.",
        "Build targeted social media campaigns and client workflows to drive private photo package bookings.",
      ],
      tags: ["Live Action", "Lightroom Classic", "Color Grading", "Client Workflow"],
    },
    {
      company: "Camp Yawgoog, Narragansett Council · Rockville, RI",
      role: "Program Staff & Leadership Director / Assistant Scoutmaster",
      dates: "2024–Present",
      bullets: [
        "Supervised daily camp schedule logistics, campsite operations, and outdoor program execution for hundreds of youth campers weekly.",
        "Mentored junior staff within the Yawgoog Leadership Experience in all aspects of leadership, including problem resolution.",
      ],
      tags: ["Operations", "Youth Mentoring", "Leadership"],
    },
  ],
  activities: [
    {
      company: "Cumberland High School",
      role: "Varsity Track & Field Captain & Throws Specialist",
      dates: "2023–Present",
      bullets: [
        "4-Season Varsity Track & Field Captain.",
        "All-American Hammer Thrower; 3-Time National Championship Competitor (12-lb hammer & 25-lb weight throw).",
        "Lead daily technical form improvement and warm-ups for underclassmen.",
      ],
    },
    {
      company: "Tucker Athletic Complex Renovation & Troop Leadership",
      role: "Eagle Scout (Vigil Honor) & Service Project Director",
      dates: "2024–Present",
      bullets: [
        "Led 150+ volunteer and contractor hours to install a dual hammer/discus circle and restore 86+ track hurdles.",
        "Held key youth troop leadership roles including Assistant Senior Patrol Leader (1 year), Quartermaster (2 years), and Order of the Arrow Representative (3 years).",
      ],
    },
    {
      company: "Order of the Arrow, Tulpe Lodge",
      role: "Vice Chief of Program",
      dates: "2024–Present",
      bullets: [
        "Elected to two terms coordinating regional fellowship conferences, event registration, and service weekends.",
      ],
    },
  ],
  awards: [
    { title: "All-American, Hammer Throw", org: "National Track & Field Championships", year: "2026" },
    { title: "Vigil Honor Member", org: "Order of the Arrow, Tulpe Lodge", year: "2026" },
    { title: "Eagle Scout", org: "Scouting America", year: "2026" },
    { title: "4x Varsity Throws MVP", org: "Cumberland High School Track & Field", year: "2024–2026" },
    { title: "Marvel Award (Top Leadership)", org: "Camp Yawgoog Leadership Experience", year: "2023" },
    { title: "Rookie of the Year", org: "Troop 711 Albion", year: "2021" },
  ],
  skills: [
    {
      label: "Technical & Media",
      items: [
        "Fast-action athletic tracking",
        "Low-light stadium capture",
        "Off-camera lighting",
        "Adobe Lightroom Classic",
        "Batch processing",
        "Multi-account social media management",
        "Content strategy",
      ],
    },
    {
      label: "Leadership & Operations",
      items: [
        "Volunteer crew coordination",
        "Facility maintenance",
        "Youth mentoring",
        "Risk management protocols",
      ],
    },
  ],
  education: [
    {
      school: "Cumberland High School",
      degree: "High School Diploma Candidate",
      dates: "Expected June 2027",
      highlights: ["4-Season Varsity Track & Field Captain"],
    },
  ],
};
