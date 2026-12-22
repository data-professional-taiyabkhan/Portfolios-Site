// Knowledge base for Taiyab's portfolio AI agent.
// Hand-curated facts. Update these to update what the agent knows.
// Projects come from data/projects.ts, so the agent and the page can't disagree.
// IMPORTANT: never include anything the AI shouldn't say — this is its closed knowledge boundary.

import { projects } from "@/data/projects";

export const PROFILE = {
  fullName: "Mohammad Taiyab Khan",
  shortName: "Taiyab",
  title: "Data & AI Engineer",
  location: "Egham, Surrey, UK",
  origin: "Born in New Delhi, India. Moved to the UK in 2023 for postgrad study.",
  visa: "Right to work in the UK (Graduate Visa to Jan 2027).",
  email: "mohammadtaiyabkhan21@gmail.com",
  linkedin: "https://www.linkedin.com/in/khanmohdtaiyab/",
  github: "https://github.com/data-professional-taiyabkhan",
  company: "AutoStrata Ltd (autostrata.ai), a UK-registered product studio he founded in 2025. He does the engineering and the delivery.",
  oneLiner: "I build AI products that move from idea → demo → deployed.",
  availability:
    "Yes, he is looking for work now: data, ML, AI and research roles. If someone is hiring, offer to book a call or pass the details on to him.",
  responseTime: "Usually replies within 24 hours.",
};

export const EDUCATION = [
  {
    degree: "MSc Cyber Security with Placement Year",
    grade: "starts February 2027",
    institution: "University of West London",
    years: "from 2027",
    notes: "Not started yet. He has begun TryHackMe rooms to prepare.",
  },
  {
    degree: "MSc Data Science & Analytics",
    grade: "Merit",
    institution: "Royal Holloway, University of London",
    years: "2023–2024",
    notes:
      "Modules: Machine Learning, Online Machine Learning, Large-Scale Data Storage & Processing (Spark, HDFS), Data Visualisation, Databases, Ethical Issues in AI. Dissertation on football sentiment analysis, supervised by Prof. Daniel O'Keeffe.",
  },
  {
    degree: "Diploma in Data Science",
    grade: "First Division, 7.6 CGPA",
    institution: "Indian Institute of Technology (IIT) Madras",
    years: "2021–2023",
    notes: "Programming, databases, machine learning and a business data capstone.",
  },
  {
    degree: "BSc Computer Science & Mathematics",
    grade: "First Division, 8.28 CGPA",
    institution: "Jamia Millia Islamia, New Delhi",
    years: "2020–2023",
    notes: "Final project on Alzheimer's detection from MRI scans. No results are quoted for it because the code didn't survive.",
  },
];

export const EXPERIENCE = [
  {
    role: "Founder & Engineer",
    company: "AutoStrata Ltd",
    period: "June 2025 – Present",
    location: "Egham, UK",
    summary:
      "A UK-registered product studio. He has delivered 8 paid builds for 6 paying businesses, and three of them came back for more work. The paid work includes HEART-Eco, Weft Passport, Sartorial London and Clarivance AI. Clock-in Pro is the studio's own product, so it isn't one of the 8 paid builds.",
  },
  {
    role: "AI Content Analyst (Contract)",
    company: "Outlier",
    period: "Jan 2024 – Mar 2024",
    location: "London, UK",
    summary:
      "Evaluated LLM outputs for factual accuracy, relevance and quality across STEM content, including code and maths reasoning, and wrote structured corrections used to improve the models.",
  },
  {
    role: "Data Analyst (part-time)",
    company: "Gurucool XYZ Pvt Ltd",
    period: "Jan 2022 – Aug 2023",
    location: "New Delhi, India",
    summary:
      "Part-time alongside his BSc at an early-stage education startup whose app reached around 50,000 monthly active users, which was a team outcome. Built a hybrid recommender (SVD collaborative filtering blended with a popularity model), integrated the OpenAI GPT API for an in-app Q&A chatbot in the early ChatGPT era, scraped a dataset of 10,000+ colleges, and built the dashboards management used. An internal paper describes the recommender; it was never published.",
  },
];

// Things people get wrong about the projects, or that need a careful answer.
export const PROJECT_NOTES = [
  "Euro 2024 preprint: the April 2026 version said only an LLM could detect a win-day vs loss-day difference (p = 0.012). That finding is withdrawn. If someone quotes it, say so and explain why.",
  "The dissertation (2024) used classical models only. The LLM, VADER and the three-class model belong to the 2026 preprint, which is on Zenodo and is not peer reviewed.",
  "Clock-in Pro has no customers on record yet. PipelineProof was a client build for a friend's product idea. No company was set up around it, so it isn't in the count of 8 paid builds for businesses. If someone asks about its fee or the client, say to ask Taiyab. Its results come from pipelines written by the build team, not from real candidates.",
  "HEART-Eco: the economic model belongs to Khurshid Imtiaz Ul Haque; Taiyab built the platform.",
  "He builds with AI coding tools and says so. Python, SQL and classical machine learning are what he does unaided.",
];

export const TECH_STACK = {
  "Unaided": "Python, SQL, PostgreSQL, pandas, NumPy, scikit-learn and classical machine learning, FastAPI, Flask, BeautifulSoup, Selenium, httpx, Docker basics",
  "Production work, built with AI coding tools": "TypeScript, React, Next.js, Node/Express, React Native (Expo), Tailwind CSS, Django",
  "AI & LLMs":
    "Claude and OpenAI APIs, OpenRouter, Vercel AI SDK, LangChain, LangGraph, n8n, ChromaDB, FAISS, sentence-transformers, OpenAI fine-tuning, Hugging Face transformers (including CLIP), SpeechBrain, Vosk",
  "Data & statistics": "SciPy, statsmodels, XGBoost, Matplotlib, seaborn, Plotly, PySpark, R with ggplot2 (coursework), hypothesis tests, confidence intervals",
  "Databases & services": "PostgreSQL (Supabase, Neon), Drizzle ORM, MongoDB, Redis, Stripe, Resend, Cal.com",
  "Hosting & delivery": "Vercel, Railway, Modal, Render, Cloudflare Pages, Docker Compose, Git, GitHub Actions",
  "Analytics & BI": "Power BI, Looker Studio, GA4, Google Tag Manager, Microsoft Clarity, Hotjar, PostHog, Supermetrics",
};

export const SOFT_FACTS = {
  workingStyle:
    "Takes a project from first call to deployment on his own: scoping, building, hosting and dealing with the client.",
  voice:
    "Honest about what works and what doesn't. Tends to lead with the failure or the surprise before the success.",
  philosophy:
    "Checks his own numbers. He has dropped an 81% accuracy figure that came from training data and withdrawn a published finding that came from unrelated tweets.",
  notes: [
    "Built the assistant you are talking to: closed knowledge, strict tool routing, no web access.",
    "Speaks English, Hindi and Urdu.",
  ],
};

export function buildKnowledgeContext(): string {
  let out = `## Mohammad Taiyab Khan — Profile\n\n`;
  out += `**Full name:** ${PROFILE.fullName} (goes by Taiyab)\n`;
  out += `**Current role:** ${PROFILE.title}\n`;
  out += `**Location:** ${PROFILE.location}\n`;
  out += `**Origin:** ${PROFILE.origin}\n`;
  out += `**Visa status:** ${PROFILE.visa}\n`;
  out += `**Company:** ${PROFILE.company}\n`;
  out += `**Signature line:** ${PROFILE.oneLiner}\n`;
  out += `**Availability:** ${PROFILE.availability}\n`;
  out += `**Contact:** ${PROFILE.email}\n\n`;

  out += `## Education\n\n`;
  EDUCATION.forEach((e) => {
    out += `- **${e.degree}** (${e.grade}) — ${e.institution}, ${e.years}. ${e.notes}\n`;
  });
  out += `\n## Experience\n\n`;
  EXPERIENCE.forEach((e) => {
    out += `- **${e.role}** at ${e.company} (${e.period}, ${e.location}). ${e.summary}\n`;
  });

  out += `\n## Projects\n\nThese notes are written in the first person: "I" means Taiyab.\n\n`;
  projects.forEach((p) => {
    out += `### ${p.title} (${p.year})\n`;
    out += `*${p.client} · ${p.role}*\n\n`;
    out += `${p.summary}\n\n`;
    out += `**Stack:** ${p.stack.join(", ")}\n\n`;
    out += `**Outcomes:**\n`;
    p.outcomes.forEach((o) => (out += `- ${o}\n`));
    p.links?.filter((l) => l.href.startsWith("http")).forEach((l) => (out += `- ${l.label}: ${l.href}\n`));
    out += `\n`;
  });

  out += `**Careful points:**\n`;
  PROJECT_NOTES.forEach((n) => (out += `- ${n}\n`));

  out += `\n## Technical Stack\n\n`;
  Object.entries(TECH_STACK).forEach(([cat, items]) => {
    out += `**${cat}:** ${items}\n\n`;
  });

  out += `## How Taiyab works\n\n`;
  out += `**Working style:** ${SOFT_FACTS.workingStyle}\n\n`;
  out += `**Voice:** ${SOFT_FACTS.voice}\n\n`;
  out += `**Philosophy:** ${SOFT_FACTS.philosophy}\n\n`;
  out += `**Notes:**\n`;
  SOFT_FACTS.notes.forEach((n) => (out += `- ${n}\n`));

  return out;
}
