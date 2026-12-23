import {
  PersonalInfo,
  ProjectItem,
  ExperienceItem,
  CertItem,
  CompetitiveStats,
} from "../hooks/usePortfolioStore";

export interface PortfolioSnapshot {
  personalInfo: PersonalInfo;
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  certs: CertItem[];
  skills: Record<string, string[]>;
  competitiveStats: CompetitiveStats;
}

export type RobotForm =
  | "scout"
  | "scholar"
  | "mecha"
  | "architect"
  | "matrix"
  | "sentinel"
  | "trophy"
  | "comms"
  | "guard";

export interface AgentReply {
  /** Text displayed in the robot HUD console */
  text: string;
  /** Shorter/cleaner version for speechSynthesis if needed */
  speechText: string;
  /** Optional section id to scroll to */
  sectionId?: string;
  /** Optional specific card or section DOM id for the robot to glide to */
  targetId?: string;
  /** Distinct chassis/shape for the robot */
  robotForm: RobotForm;
  /** Optional accent color override (e.g., from a specific project card) */
  accentColor?: string;
  /** Optional label for the section jump button */
  sectionLabel?: string;
  /** True when the query was outside portfolio scope */
  outOfScope?: boolean;
}

export interface TourStep {
  id: string;
  title: string;
  sectionId: string;
  buildReply: (data: PortfolioSnapshot) => AgentReply;
}

const OUT_OF_SCOPE_PATTERNS = [
  /\b(weather|temperature|forecast|rain|sunny)\b/i,
  /\b(joke|poem|story|song|lyrics|riddle)\b/i,
  /\b(politics|president|prime minister|election|news)\b/i,
  /\b(movie|cricket|football|score|stock|bitcoin|crypto)\b/i,
  /\b(recipe|cook|food|restaurant)\b/i,
  /\b(solve|homework|write code for|debug my|explain quantum|what is the capital)\b/i,
];

function normalize(input: string): string {
  return input.toLowerCase().trim();
}

function formatIntro(data: PortfolioSnapshot): AgentReply {
  const { personalInfo } = data;
  const text = `${personalInfo.name} is an ${personalInfo.title}, currently pursuing ${personalInfo.degree} at ${personalInfo.university} with a CGPA of ${personalInfo.cgpa}. ${personalInfo.tagline}`;
  return {
    text,
    speechText: text,
    sectionId: "about",
    targetId: "about",
    robotForm: "scholar",
    accentColor: "#10b981",
    sectionLabel: "View About",
  };
}

function formatEducation(data: PortfolioSnapshot): AgentReply {
  const { personalInfo } = data;
  const text = `Education: ${personalInfo.degree} at ${personalInfo.university} (CGPA: ${personalInfo.cgpa}). Previously completed Class 12 at ${personalInfo.class12}.`;
  return {
    text,
    speechText: text,
    sectionId: "about",
    targetId: "about",
    robotForm: "scholar",
    accentColor: "#10b981",
    sectionLabel: "View Education",
  };
}

function formatExperiences(data: PortfolioSnapshot): AgentReply {
  const { experiences } = data;
  if (!experiences.length) {
    return {
      text: "No work experience entries are currently listed in the portfolio.",
      speechText: "No work experience entries are currently listed in the portfolio.",
      sectionId: "experience",
      targetId: "experience",
      robotForm: "mecha",
      accentColor: "#6366f1",
      sectionLabel: "View Experience",
    };
  }
  const latest = experiences[0];
  const highlights = latest.highlights.slice(0, 2).join(" ");
  const text = `${data.personalInfo.name} has ${experiences.length} experience record${experiences.length > 1 ? "s" : ""}. Most notably: ${latest.role} at ${latest.company} (${latest.period}, ${latest.status}). ${highlights}`;
  return {
    text,
    speechText: text,
    sectionId: "experience",
    targetId: "experience",
    robotForm: "mecha",
    accentColor: latest.accent || "#6366f1",
    sectionLabel: "View Experience",
  };
}

function formatProjects(data: PortfolioSnapshot, specific?: ProjectItem): AgentReply {
  if (specific) {
    const stackList = specific.stack.join(", ");
    const detail = specific.details || specific.desc;
    const text = `Project "${specific.name}" (${specific.tag}): ${detail} Built with ${stackList}.`;
    return {
      text,
      speechText: text,
      sectionId: "projects",
      targetId: `project-card-${specific.id}`,
      robotForm: "architect",
      accentColor: specific.accent || "#06b6d4",
      sectionLabel: `Inspect ${specific.name}`,
    };
  }

  const names = data.projects.map((p) => p.name).join(", ");
  const text = `Srujith has built ${data.projects.length} featured projects: ${names}. Ask me about any specific project—like NoteWise, Emporium, or Movie Sentiment Classifier—for full details.`;
  return {
    text,
    speechText: text,
    sectionId: "projects",
    targetId: "projects",
    robotForm: "architect",
    accentColor: "#06b6d4",
    sectionLabel: "View Projects",
  };
}

function formatSkills(data: PortfolioSnapshot): AgentReply {
  const categories = Object.entries(data.skills);
  if (!categories.length) {
    return {
      text: "No skill categories are currently listed.",
      speechText: "No skill categories are currently listed.",
      sectionId: "skills",
      targetId: "skills",
      robotForm: "matrix",
      accentColor: "#8b5cf6",
      sectionLabel: "View Skills",
    };
  }
  const summary = categories
    .map(([cat, items]) => `${cat}: ${items.slice(0, 5).join(", ")}`)
    .join(" · ");
  const text = `Core technical skills across ${categories.length} domains — ${summary}.`;
  return {
    text,
    speechText: `Srujith's core technical skills span ${categories.length} domains: ${categories.map(([cat, items]) => `${cat} including ${items.slice(0, 4).join(", ")}`).join("; ")}.`,
    sectionId: "skills",
    targetId: "skills",
    robotForm: "matrix",
    accentColor: "#8b5cf6",
    sectionLabel: "View Skills",
  };
}

function formatCertifications(data: PortfolioSnapshot): AgentReply {
  const { certs } = data;
  if (!certs.length) {
    return {
      text: "No certifications are currently listed.",
      speechText: "No certifications are currently listed.",
      sectionId: "certifications",
      targetId: "certifications",
      robotForm: "sentinel",
      accentColor: "#10b981",
      sectionLabel: "View Certifications",
    };
  }
  const list = certs.map((c) => `${c.name} (${c.issuer}, ${c.year})`).join("; ");
  const text = `Srujith holds ${certs.length} verified certifications: ${list}.`;
  return {
    text,
    speechText: text,
    sectionId: "certifications",
    targetId: "certifications",
    robotForm: "sentinel",
    accentColor: "#10b981",
    sectionLabel: "View Certifications",
  };
}

function formatCompetitiveStats(data: PortfolioSnapshot): AgentReply {
  const { competitiveStats } = data;
  const text = `Competitive Programming: ${competitiveStats.totalSolved}+ problems solved overall — ${competitiveStats.leetcode.solved} on LeetCode (rating ${competitiveStats.leetcode.rating}), ${competitiveStats.codechef.solved} on CodeChef (${competitiveStats.codechef.stars}), ${competitiveStats.codeforces.rank} on Codeforces (rating ${competitiveStats.codeforces.rating}), ${competitiveStats.geeksforgeeks.solved} on GeeksforGeeks, and ${competitiveStats.hackerrank.solved} on HackerRank.`;
  return {
    text,
    speechText: text,
    sectionId: "competitive",
    targetId: "competitive",
    robotForm: "trophy",
    accentColor: "#f59e0b",
    sectionLabel: "View Live Stats",
  };
}

function formatContact(data: PortfolioSnapshot): AgentReply {
  const { personalInfo } = data;
  const text = `You can reach ${personalInfo.name} via email at ${personalInfo.email}, or connect on GitHub and LinkedIn (links available in the Contact section).`;
  return {
    text,
    speechText: `You can reach Srujith via email at ${personalInfo.email}, or through his GitHub and LinkedIn profiles in the Contact section.`,
    sectionId: "contact",
    targetId: "contact",
    robotForm: "comms",
    accentColor: "#06b6d4",
    sectionLabel: "Go to Contact",
  };
}

export const GUIDED_TOUR_STEPS: TourStep[] = [
  {
    id: "intro",
    title: "01 · Identity & Bio",
    sectionId: "about",
    buildReply: formatIntro,
  },
  {
    id: "experience",
    title: "02 · Experience",
    sectionId: "experience",
    buildReply: formatExperiences,
  },
  {
    id: "projects",
    title: "03 · Projects",
    sectionId: "projects",
    buildReply: (data) => formatProjects(data),
  },
  {
    id: "skills",
    title: "04 · Skills",
    sectionId: "skills",
    buildReply: formatSkills,
  },
  {
    id: "stats",
    title: "05 · Live Stats",
    sectionId: "competitive",
    buildReply: formatCompetitiveStats,
  },
  {
    id: "contact",
    title: "06 · Contact",
    sectionId: "contact",
    buildReply: formatContact,
  },
];

/**
 * Generates a strictly portfolio-scoped response from live portfolio data.
 * Any query outside Srujith's portfolio is politely refused.
 */
export function answerPortfolioQuery(rawQuery: string, data: PortfolioSnapshot): AgentReply {
  const q = normalize(rawQuery);

  if (!q) {
    return {
      text: "Ask me anything about Srujith's bio, experience, projects, skills, certifications, competitive stats, or contact info.",
      speechText: "Ask me anything about Srujith's portfolio.",
      robotForm: "scout",
    };
  }

  // Explicit off-topic block
  if (OUT_OF_SCOPE_PATTERNS.some((re) => re.test(q))) {
    const msg =
      "Scope Lock: I am Srujith's dedicated Portfolio Agent. I can only explain Srujith's background, experience, projects, skills, certifications, live stats, and contact details.";
    return {
      text: msg,
      speechText: msg,
      robotForm: "guard",
      accentColor: "#f59e0b",
      outOfScope: true,
    };
  }

  // Greeting
  if (/^(hi|hello|hey|hola|namaste|yo|greetings)\b/.test(q)) {
    const msg = `Hello! I'm Srujith's Portfolio Agent. I can explain his AI/ML & Full-Stack background, ${data.projects.length} projects, ${data.competitiveStats.totalSolved}+ coding problems solved, and how to contact him.`;
    return {
      text: msg,
      speechText: msg,
      robotForm: "scout",
    };
  }

  // Specific project match by name or tag/stack
  const matchedProject = data.projects.find((p) => {
    const nameLower = p.name.toLowerCase();
    return q.includes(nameLower) || nameLower.split(" ").some((w) => w.length > 3 && q.includes(w));
  });
  if (matchedProject) {
    return formatProjects(data, matchedProject);
  }

  // Topic routing
  if (/\b(who|about|bio|srujith|intro|introduce|yourself|summary|overview)\b/.test(q)) {
    return formatIntro(data);
  }

  if (/\b(edu|education|college|university|aditya|cgpa|gpa|degree|b\.?tech|school|class 12|narayana)\b/.test(q)) {
    return formatEducation(data);
  }

  if (/\b(exp|experience|intern|internship|work|job|company|technical hub|career)\b/.test(q)) {
    return formatExperiences(data);
  }

  if (/\b(proj|project|projects|built|build|app|apps|portfolio)\b/.test(q)) {
    return formatProjects(data);
  }

  if (/\b(skill|skills|tech|stack|language|languages|framework|frameworks|tool|tools|python|react|java|c\+\+|typescript|next\.?js|postgres|ml|ai)\b/.test(q)) {
    return formatSkills(data);
  }

  if (/\b(cert|certs|certificate|certificates|certification|certifications|badge|badges|credential)\b/.test(q)) {
    return formatCertifications(data);
  }

  if (/\b(stat|stats|competitive|leetcode|codechef|codeforces|hackerrank|gfg|geeksforgeeks|rating|rank|solved|dsa|cp)\b/.test(q)) {
    return formatCompetitiveStats(data);
  }

  if (/\b(contact|email|mail|reach|hire|github|linkedin|resume|cv|social)\b/.test(q)) {
    return formatContact(data);
  }

  // Default strict guardrail for anything unrecognized
  const fallback =
    "Scope Lock: I only answer questions about Srujith's portfolio — his bio, education, experience, projects, skills, certifications, competitive programming stats, or contact info.";
  return {
    text: fallback,
    speechText: fallback,
    robotForm: "guard",
    accentColor: "#f59e0b",
    outOfScope: true,
  };
}
