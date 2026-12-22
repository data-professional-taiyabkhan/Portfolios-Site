export type Project = {
  slug: string;
  number: string;
  title: string;
  client: string;
  year: string;
  role: string;
  category: "client" | "research" | "analysis" | "tool";
  oneLiner: string;
  summary: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
  problem: string;
  approach: string[];
  stack: string[];
  outcomes: string[];
  links?: { label: string; href: string }[];
  highlight?: boolean;
};

export const projects: Project[] = [
  {
    slug: "portfolio-ai-agent",
    number: "00",
    title: "This site's AI assistant",
    client: "Self · taiyab.autostrata.ai",
    year: "2026",
    role: "Architecture, prompt design, implementation",
    category: "client",
    oneLiner: "An AI agent you can try right here. It answers questions about my work and books calls into my real calendar.",
    summary:
      "An agent with three tools, a closed knowledge base and real side effects. It can answer questions about my work, check my calendar, and book a 15-minute call without leaving the chat. I built it so visitors don't have to email back and forth to get a meeting.",
    tags: ["Agentic AI", "Tool calling", "Claude Haiku 4.5", "Vercel AI SDK", "Cal.com API", "Resend"],
    metrics: [
      { label: "Tools wired", value: "3" },
      { label: "Knowledge", value: "Closed" },
      { label: "Avg cost/turn", value: "~$0.005" },
    ],
    problem:
      "A portfolio should make someone think 'I want to talk to this person', and most then make that step painful: find the email, write the email, hope for a reply. I wanted one chat that could answer questions, check my actual calendar and book a call on the spot.",
    approach: [
      "Vercel AI SDK with Claude Haiku 4.5 via OpenRouter for the agent loop and tool calls.",
      "Closed knowledge: a hand-written knowledge base is the only thing it can answer from. No web search and no general knowledge.",
      "Tools for checking availability and booking (Cal.com API v2) and for leaving a message (Resend).",
      "Hard refusal rules: it doesn't negotiate, doesn't commit on offers, doesn't speak as me and doesn't invent facts.",
      "Rate limits per visitor (50 messages a day, 20 per 10 minutes) that sit in front of the model.",
      "The console sits in the page, next to the introduction, and streams its replies.",
    ],
    stack: ["Vercel AI SDK", "Claude Haiku 4.5", "OpenRouter", "Cal.com API v2", "Resend", "Next.js 14", "TypeScript"],
    outcomes: [
      "Real in-chat booking: a visitor picks a slot and it appears on my calendar.",
      "Messages reach my inbox with reply-to set to the visitor, so I can answer in two clicks.",
    ],
    links: [{ label: "Try it", href: "#" }],
    highlight: true,
  },
  {
    slug: "pipelineproof",
    number: "01",
    title: "PipelineProof",
    client: "Client build for a friend's product idea",
    year: "2026",
    role: "Engineer",
    category: "client",
    oneLiner: "Re-runs a candidate's machine learning take-home in a sealed sandbox and shows where the score leaks.",
    summary:
      "A hiring-assessment tool for machine learning take-homes. It runs a candidate's submission again with the internet cut off, checks the score they claim on data they never saw, and measures what each planted defect did to their result. A person confirms or overrides every recommendation, and no AI grades the candidate.",
    tags: ["Python", "scikit-learn", "FastAPI", "Modal", "Supabase", "Model evaluation"],
    metrics: [
      { label: "Checks right on 80 unseen datasets", value: "1,588 of 1,600" },
      { label: "Sealed runs per submission", value: "4" },
      { label: "Status", value: "Deployed" },
    ],
    problem:
      "A take-home score says very little by itself. It can come from leaked columns, duplicated rows or a lucky split, and a reviewer reading a notebook will often miss it. I had made that mistake myself: a classifier from my diploma scored 0.81 on the data it trained on and 0.636 on data it hadn't seen.",
    approach: [
      "Every candidate gets a dataset generated for them, with the same kinds of defects planted in it.",
      "Each submission runs four times in fresh sandboxes with no internet, and the right answers stay outside.",
      "Twin runs repeat the same pipeline with one defect switched off, so each finding rests on a measured change in the score.",
      "Tracing records every split, fit and score, which points to the line where something went wrong.",
      "An LLM drafts a plain-English summary of the findings. It never grades.",
    ],
    stack: ["Python", "pandas", "scikit-learn", "FastAPI", "HTMX", "Modal", "gVisor sandboxes", "Supabase Postgres"],
    outcomes: [
      "On 40 unseen datasets per task, 788 of 800 checks were right on customer churn and 800 of 800 on card fraud.",
      "Careful pipelines were wrongly flagged twice in 2,600 checks.",
      "We wrote the test pipelines ourselves, so this shows that the checks work, not how the tool does on real candidates.",
    ],
    highlight: true,
  },
  {
    slug: "clock-in-pro",
    number: "02",
    title: "Clock-in Pro",
    client: "Autostrata product",
    year: "2025–26",
    role: "Solo full-stack engineer",
    category: "client",
    oneLiner: "Attendance for small businesses: staff clock in from their phone with a face check, inside the site boundary.",
    summary:
      "Time and attendance software for UK small businesses. Staff clock in with a face check inside a GPS boundary, or with a PIN if the camera won't do. Owners get the rota, lateness, hours and a payroll export. Sign-up is open.",
    tags: ["React", "TypeScript", "Node/Express", "PostgreSQL", "face-api.js", "Stripe", "Railway"],
    metrics: [
      { label: "Postgres tables", value: "15" },
      { label: "API endpoints", value: "76" },
      { label: "Status", value: "Live, sign-up open" },
    ],
    problem:
      "Small businesses lose money when people clock in for each other and when payroll is worked out by hand. Most attendance software needs new hardware or an enterprise contract. I wanted something that works on the phones staff already have.",
    approach: [
      "Started as Python face-recognition experiments from tutorials. It took seven attempts to get to the version that shipped.",
      "The browser turns a face into a list of numbers with face-api.js, and the server compares it with the stored one. No photo is kept.",
      "Clock-ins count only after the server has checked the face or PIN and the location.",
      "Consent for face data is recorded with the policy version, the time, and a way to withdraw it.",
      "Weekly contracts and one-off shifts feed the rota, which works out who is late, who left early and who didn't show.",
    ],
    stack: ["React 18", "TypeScript", "Node/Express", "PostgreSQL (Neon)", "Drizzle ORM", "face-api.js", "three.js", "Stripe", "Railway"],
    outcomes: [
      "Live at clockinpro.autostrata.ai with a free first month.",
      "In testing the same person scored 0.3 to 0.5 against their own template and other people 0.75 to 0.9, with the cut-off at 0.6.",
      "Still missing: a liveness check, which tells a real face from a photo of one.",
    ],
    links: [
      { label: "Live", href: "https://clockinpro.autostrata.ai" },
      { label: "GitHub", href: "https://github.com/data-professional-taiyabkhan/clock-in-pro" },
    ],
    highlight: true,
  },
  {
    slug: "heart-eco",
    number: "03",
    title: "HEART-Eco",
    client: "Paid engagement · via Autostrata",
    year: "2025–26",
    role: "Lead engineer",
    category: "client",
    oneLiner: "Turns a researcher's economic scoring model into a site anyone can explore and question.",
    summary:
      "Built for Khurshid Imtiaz Ul Haque, a Canadian researcher who created the HEART economic model. The model is his and the platform is mine: country comparison, forecasts from 2026 to 2030, a score calculator, member accounts and an assistant that answers from his sources only.",
    tags: ["Next.js 14", "TypeScript", "Supabase Auth", "n8n", "Recharts", "Forecasting"],
    metrics: [
      { label: "Economies covered", value: "22" },
      { label: "Forecast horizon", value: "2026–2030" },
      { label: "Paid phases", value: "2" },
    ],
    problem:
      "The model lived in spreadsheets and long documents. He wanted people who aren't economists to compare countries and ask questions, without an AI making numbers up or pulling them from the open web.",
    approach: [
      "Wrote the pipeline that turns his Excel files into the data behind the site, and checked my output against his own figures (mean error 0.03 on the headline score).",
      "Tried several forecasting models. Some overfitted and others missed the trend, so I settled on averaging a linear regression with a moving-average baseline.",
      "Built nine assistant prototypes, including LangGraph, two kinds of retrieval and a fine-tuned model. The one that shipped is an n8n agent, because he can keep it running without me.",
      "Added accounts, core and member access checked on the server, and a daily limit on chat messages.",
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind", "Recharts", "Supabase", "n8n", "Railway"],
    outcomes: [
      "Live at www.ecoheartai.com.",
      "He came back for a second paid phase and wrote me a letter of recommendation.",
    ],
    links: [{ label: "Live", href: "https://www.ecoheartai.com" }],
    highlight: true,
  },
  {
    slug: "clarivance-ai",
    number: "04",
    title: "Clarivance AI",
    client: "Paid engagement · via Autostrata",
    year: "2026",
    role: "Site recovery, then product engineer",
    category: "client",
    oneLiner: "First I recovered their website. Then they asked me to build the product.",
    summary:
      "Clarivance came to me after their previous developer vanished with their website. I recovered it from a zip of his code. They came back for the product: a cash forecast for UK sole traders that shows how much is safe to spend after tax.",
    tags: ["Python", "NumPy", "Django", "React", "TypeScript", "Monte Carlo"],
    metrics: [
      { label: "Simulated years per forecast", value: "2,000" },
      { label: "Engine tests", value: "47" },
      { label: "Status", value: "Pilot live" },
    ],
    problem:
      "Sole traders see one bank balance and have to guess how much of it belongs to HMRC. Clarivance wanted one honest number, with a range around it.",
    approach: [
      "Recovery first: got an unfamiliar codebase running from a zip and put the site back under the client's own control.",
      "A NumPy engine simulates the rest of the tax year 2,000 times and applies income tax and National Insurance to every run.",
      "Tax rules live in versioned data files, separate from the code.",
      "The pilot reads bank statements as CSV from about ten banks, lets the user correct categories, and can export or delete everything it holds.",
    ],
    stack: ["Python", "NumPy", "Django", "React", "TypeScript", "Docker", "Railway"],
    outcomes: [
      "The client controls its own site again, and the pilot is live.",
      "The figures are estimates, not tax advice, and I make no claim about accuracy until it has been tested against real years.",
    ],
    links: [{ label: "Pilot", href: "https://app.clarivanceai.co.uk" }],
    highlight: true,
  },
  {
    slug: "weft-passport",
    number: "05",
    title: "Weft Passport",
    client: "Paid engagement · via Autostrata",
    year: "2026",
    role: "Solo full-stack engineer",
    category: "client",
    oneLiner: "Scan a code on a piece of cloth and see who wove it, on which loom, and where.",
    summary:
      "A provenance platform for Silk and Soil, an early-stage ethical fashion company in Sheffield. Field staff record the artisan, loom and batch, an admin certifies it, and the shopper gets a public page behind a QR code.",
    tags: ["Next.js 14", "TypeScript", "Supabase", "Postgres", "QR", "Provenance"],
    metrics: [
      { label: "Pages", value: "36" },
      { label: "Supabase tables", value: "12" },
      { label: "Status", value: "Live" },
    ],
    problem:
      "Machine-made cloth is often sold as handwoven. The client wants to be ready for the EU's rules on green claims and digital product passports, and to be able to prove where a fabric came from.",
    approach: [
      "Modelled the supply chain itself: clusters, coordinators, artisans, looms, batches and items.",
      "Accounts with role-based access for admins, brands and field coordinators.",
      "A batch goes from capture to submission to certification, and then gets its public page and QR code.",
      "A compliance section keeps the documents and can export them.",
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase (Auth, Postgres)", "Recharts", "Tailwind", "Vercel"],
    outcomes: [
      "Live at weftpassport.co.uk.",
      "The founder has a working platform she can show people.",
    ],
    links: [{ label: "Live", href: "https://weftpassport.co.uk" }],
    highlight: true,
  },
  {
    slug: "sartorial-london",
    number: "06",
    title: "Sartorial London",
    client: "Paid engagement · via Autostrata",
    year: "2025",
    role: "Marketplace engineer",
    category: "client",
    oneLiner: "Joined a live rental marketplace I hadn't built and added what the platform couldn't do by itself.",
    summary:
      "A designer outfit rental marketplace on Sharetribe Flex. The owners had built it; I joined for two paid phases and added the security deposit flow, proper five-day rentals, shipping fees and a new landing page.",
    tags: ["Sharetribe Flex", "Stripe", "React", "Node"],
    metrics: [
      { label: "Paid phases", value: "2" },
      { label: "Rental window", value: "Fixed 5-day" },
      { label: "Deposit flow", value: "Stripe holds" },
    ],
    problem:
      "Rentals need rules a normal shop doesn't: a fixed window, a deposit that can be charged later, and a clear record of what was sent, received and returned. Sharetribe didn't cover that.",
    approach: [
      "Stripe card holds for the security deposit, captured later only if needed.",
      "Five-day rentals with the end date worked out automatically and availability checked for the whole window.",
      "Shipping fees on rentals as well as sales, and custom states for sent, received and returned.",
      "A rebuilt landing page with a carousel of the newest listings from the Sharetribe API.",
    ],
    stack: ["Sharetribe Flex", "Stripe", "React", "Node/Express"],
    outcomes: [
      "I learned Stripe from zero on this job.",
      "The client came back for the second phase and left a public review.",
    ],
    links: [{ label: "Source repo", href: "https://github.com/sjamil168/sartorialLondon" }],
    highlight: true,
  },
  {
    slug: "godot-bug-finder",
    number: "07",
    title: "Godot bug finder",
    client: "Own prototype · open source",
    year: "2026",
    role: "Design and testing, built with Claude Code",
    category: "tool",
    oneLiner: "Three agents that play a game, notice when it breaks, and write the bug report.",
    summary:
      "One agent plays a Godot platformer, one looks for moments where the game stops responding or jumps, and one asks a vision model to write the report. Before each key press it checks that it's still looking at the game.",
    tags: ["Python", "CLIP", "Computer vision", "Agents", "Evaluation"],
    metrics: [
      { label: "Planted freeze caught", value: "2 fresh runs" },
      { label: "Game or not, labelled frames", value: "416 of 416" },
      { label: "Reports right, reason included", value: "3 of 5" },
    ],
    problem:
      "In the first version the only two bugs it found were screenshots of my own code editor. The game window had closed and the agent kept pressing keys into whatever was open.",
    approach: [
      "A small vision model (CLIP) checks that the screen shows the game before the agent acts.",
      "I planted a freeze that logs the moment it fires, so every run can be scored against the truth.",
      "My first rule missed it, because a paused game still animates its grass. The rewrite caught it on two new runs.",
      "A separate check tests each claim in a report against the frame-by-frame numbers, with no model involved.",
    ],
    stack: ["Python", "CLIP (Hugging Face)", "pyautogui", "OpenCV", "Claude via OpenRouter", "Godot"],
    outcomes: [
      "All five reports were right about whether it was a real bug. Two gave the wrong reason, and both reports on the freeze described frames that didn't match the data. I'd been showing those two as proof it worked, until I wrote a check that caught them.",
      "Every miss and false alarm is in the README.",
    ],
    links: [
      { label: "Replay", href: "https://data-professional-taiyabkhan.github.io/godot-bug-finder" },
      { label: "GitHub", href: "https://github.com/data-professional-taiyabkhan/godot-bug-finder" },
    ],
    highlight: true,
  },
  {
    slug: "hotel-rate-scraper",
    number: "08",
    title: "Hotel rate service",
    client: "Own project · open source",
    year: "2026",
    role: "Sole developer",
    category: "tool",
    oneLiner: "Search a place, see the hotels, and get every room and rate with a check that the prices add up.",
    summary:
      "A small live service that reads Travelodge room rates and returns them in a clean form. I wrote the first version by hand to learn Docker after an interview, and extended it with Claude Code.",
    tags: ["Python", "FastAPI", "httpx", "Redis", "Docker"],
    metrics: [
      { label: "Results cached", value: "10 min" },
      { label: "Headless browser", value: "Not needed" },
      { label: "Status", value: "Live" },
    ],
    problem:
      "An interviewer told me to learn Docker. I wanted a real reason to use it, so I built something with messy data in it.",
    approach: [
      "The prices sit inside the page as data, which I found in the browser's network tab, so there is no headless browser.",
      "Checks that the nightly prices add up to the total and refuses to answer when they don't.",
      "Says why when the source blocks the request or shows no prices, where an empty result would look like no rooms.",
    ],
    stack: ["Python 3.11", "FastAPI", "httpx", "Redis", "Docker Compose", "Railway"],
    outcomes: ["Live, with a simple search page on top of the API."],
    links: [
      { label: "Live", href: "https://hotel-rate-scraper-production.up.railway.app/" },
      { label: "GitHub", href: "https://github.com/data-professional-taiyabkhan/hotel-rate-scraper" },
    ],
    highlight: true,
  },
  {
    slug: "mummyhelp",
    number: "09",
    title: "MummyHelp",
    client: "Commissioned prototype · via Autostrata",
    year: "2025",
    role: "Solo full-stack engineer",
    category: "client",
    oneLiner: "A voice-activated SOS app for children. Built and tested on my own device, never released.",
    summary:
      "A commissioned prototype for a safety app where a child can call for help with a spoken phrase. I built the app, the backend and two speech services. It never went to real users.",
    tags: ["React Native", "Expo", "Node/Express", "Supabase", "FastAPI", "Vosk", "SpeechBrain"],
    metrics: [
      { label: "SOS delivery (device testing)", value: "~3–4s" },
      { label: "Status", value: "Prototype" },
    ],
    problem:
      "Parents wanted a way for a child to get help without unlocking a phone or finding an app.",
    approach: [
      "A Python wake-word service with Vosk offline and Google Speech as a fallback, plus fuzzy matching on the phrase.",
      "A speaker-verification service on SpeechBrain that turns a voice into 192 numbers and compares it with the child's samples.",
      "React Native (Expo) app with location and push notifications, and a Node/Express backend.",
    ],
    stack: ["React Native", "Expo", "Node/Express", "Supabase", "MongoDB", "FastAPI", "Vosk", "SpeechBrain"],
    outcomes: [
      "An alert reached the paired device in about 3 to 4 seconds in my own tests.",
      "Wake-word detection inside the phone app was never finished, and the project stopped at the prototype.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/data-professional-taiyabkhan/MummyHelpIA" }],
    highlight: false,
  },
  {
    slug: "euro-2024-paper",
    number: "10",
    title: "Euro 2024 sentiment: a result I took back",
    client: "MSc dissertation (2024) and preprint (2026)",
    year: "2024–26",
    role: "Researcher · sole author",
    category: "research",
    oneLiner: "I published a finding in April. In December I went back through the raw tweets and withdrew it.",
    summary:
      "My preprint compared four ways of reading sentiment in tweets about Euro 2024 and said only an LLM could tell the day England won the semi-final from the day they lost the final. When I had the raw tweets checked again, the difference turned out to come from tweets about other events. I corrected the paper and published the code that shows it.",
    tags: ["NLP", "Sentiment Analysis", "LLM evaluation", "Statistical Inference", "Python"],
    metrics: [
      { label: "Tweets really about Euro 2024", value: "400 of 871" },
      { label: "Win/loss difference left", value: "None" },
      { label: "Benchmark AUC, logistic regression", value: "0.927" },
    ],
    problem:
      "Can you see a football result in what people tweet? The dissertation used classical models trained on 1.6 million tweets. For the preprint I added a lexicon method, a three-class model and Claude Haiku 4.5.",
    approach: [
      "Collected the tweets after working through eight scraping tools, once free access to Twitter's data had ended.",
      "Compared logistic regression, a three-class version, VADER and a zero-shot LLM on the same tweets.",
      "In December 2026, with Claude's help, went back through the match-day tweets to check what each was about.",
      "Ran every comparison again: relevant tweets only, both kinds of t-test, and both sets of LLM labels.",
    ],
    stack: ["Python", "scikit-learn", "PySpark", "VADER", "Claude Haiku 4.5", "TweetEval"],
    outcomes: [
      "The loss-day tweets included 42 about a Canada match and 20 about a UFC fight. Without them, no method shows a difference.",
      "Two sets of labels from the same LLM differed on 30 of 871 tweets, which was enough to change the answer.",
      "What I'd do first now: look at what's in the sample, then run an LLM more than once.",
      "The corrected paper and code are on GitHub. Zenodo holds the April version. It's a preprint and hasn't been peer reviewed.",
    ],
    links: [
      { label: "Corrected paper and code", href: "https://github.com/data-professional-taiyabkhan/Predictive-Power-of-Social-Media" },
      { label: "April preprint · DOI", href: "https://doi.org/10.5281/zenodo.19675434" },
    ],
    highlight: true,
  },
  {
    slug: "bluff-simulator",
    number: "11",
    title: "Can an AI play Bluff?",
    client: "Personal project · open source",
    year: "2026",
    role: "Game and rules by me, experiments built with Claude Code",
    category: "analysis",
    oneLiner: "720,000 simulated card games to find out what wins, then three AI models take a seat.",
    summary:
      "Bluff is a card game my friends and I play. I coded it with our house rules, turned player skills into switches and tested every combination. Then I gave one seat to three AI models.",
    tags: ["Python", "Simulation", "LLM", "Experiment design"],
    metrics: [
      { label: "Best AI's win rate", value: "24%" },
      { label: "Best bot, same seat", value: "38%" },
      { label: "Simulated games", value: "720,000" },
    ],
    problem:
      "I was sure the perfect player never lies, counts cards and remembers everything. I wanted to know if that's true.",
    approach: [
      "Four skills as switches: honesty, counting your own cards, remembering the table, and a trick my friends use.",
      "All 16 combinations against casual, careful and sharp tables, 15,000 games each.",
      "Claude Haiku 5.5, GPT-6 Luna and Gemini 3.5 Flash-Lite played 100 games each, with every decision and reason logged.",
    ],
    stack: ["Python", "OpenRouter", "pandas"],
    outcomes: [
      "My perfect player wins 90% of games at a casual table and 19% at a careful one, where a fair share is 25%.",
      "The AI models called bluff 7 to 10 times a game and were right a little over a third of the time.",
      "100 games per model is a small sample, so the README gives the ranges.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/data-professional-taiyabkhan/bluff-simulator" }],
  },
  {
    slug: "uk-sponsorship-map",
    number: "12",
    title: "UK Visa Sponsorship Map",
    client: "Open-source tool",
    year: "2025–26",
    role: "Sole developer, rebuilt with Claude Code",
    category: "tool",
    oneLiner: "Shows who may sponsor a visa in the UK, and how few of them do.",
    summary:
      "A searchable map of every company on the Home Office sponsor register, joined with the visa statistics. The first version was a Flask map in 2025. I rebuilt it in September 2026 after someone asked how I knew a company really sponsors. The honest answer was that I didn't.",
    tags: ["Python", "Data Engineering", "GitHub Actions", "Leaflet.js", "Open data"],
    metrics: [
      { label: "Sponsored hires per licence, 2025", value: "0.71" },
      { label: "Skilled Worker licences", value: "121,929" },
      { label: "First post, impressions", value: "3,704" },
    ],
    problem:
      "International students are told to target companies with a licence. The register says who may sponsor. It doesn't say who does.",
    approach: [
      "Joined the register with Home Office statistics on visas granted.",
      "Search by name, town or postcode, a near-me distance filter, and CSV export.",
      "A job takes its own copy of the register every day and records what changed, because there is no official archive.",
      "Moves and renames are kept apart from real removals.",
    ],
    stack: ["Python", "pandas", "JavaScript", "Leaflet.js", "GitHub Actions", "Vercel"],
    outcomes: [
      "Live at sponsors.autostrata.ai, with a list of who was licensed this week.",
      "The figures are my own arithmetic on public Home Office data.",
    ],
    links: [
      { label: "Live", href: "https://sponsors.autostrata.ai" },
      { label: "GitHub", href: "https://github.com/data-professional-taiyabkhan/UKSponsershipCompany" },
    ],
  },
  {
    slug: "nba-shot-analysis",
    number: "13",
    title: "NBA Shot Selection Shift",
    client: "Personal research",
    year: "2025",
    role: "Sole analyst",
    category: "analysis",
    oneLiner: "Is the modern NBA really just more threes? The numbers say it's a structural shift.",
    summary:
      "A 29-season analysis of NBA shot selection (1996–97 → 2024–25) showing the league hasn't just shifted to more threes — it's restructured the entire shot chart.",
    tags: ["Python", "pandas", "nba_api", "Google Colab", "Data Storytelling"],
    metrics: [
      { label: "24+ ft attempt share", value: "10.6% → 41.9%" },
      { label: "16–24 ft attempt share", value: "25.0% → 4.8%" },
      { label: "8–16 ft FG%", value: "+4.2 pp" },
    ],
    problem:
      "Curry vs Luka, Kyrie vs Trae — the eye test says NBA players take more deep shots these days. But is that actually true, or is it just availability bias from highlight reels?",
    approach: [
      "Built a season-level dataset using Python (pandas, nba_api) covering FGA/FGM, 3PA/3PM, FG% by distance bin, and shot-distance mix.",
      "Normalised for shortened seasons (lockouts, COVID) by converting to share-of-total attempts rather than raw counts.",
      "Produced the poster in Canva from the exported season-level data.",
    ],
    stack: ["Python", "pandas", "nba_api", "Google Colab", "Canva"],
    outcomes: [
      "24+ ft attempt share rose from 10.6% → 41.9% (+31.2 percentage points) over 29 seasons.",
      "16–24 ft share collapsed from 25.0% → 4.8% (−20.2 pp).",
      "8–16 ft FG% rose from 40.2% → 44.4% (+4.2 pp) — efficiency rose even while volume fell.",
      "Conclusion: the modern NBA isn't just \"more threes\" — it's a structural shift: less midrange, more deep attempts, some zones getting more efficient.",
      "Posted on LinkedIn with a one-page infographic poster.",
    ],
  },
  {
    slug: "aapl-risk-analysis",
    number: "14",
    title: "AAPL Multi-Horizon Risk Analysis",
    client: "Personal research · finance module spin-out",
    year: "2025",
    role: "Sole analyst",
    category: "analysis",
    oneLiner: "When you're not clear on the question, more metrics just add confusion.",
    summary:
      "A 10-year study of Apple stock returns across monthly, 3-month, 6-month, and yearly horizons — exploring the difference between return volatility and estimator uncertainty.",
    tags: ["Statistical Inference", "Time-Series", "Excel", "Confidence Intervals", "Data Storytelling"],
    metrics: [
      { label: "Monthly avg return", value: "+2.3%" },
      { label: "Yearly avg return", value: "+27.6%" },
      { label: "Yearly volatility", value: "21.6%" },
    ],
    problem:
      "During an investment portfolio module at Royal Holloway, a finance professor described risk as standard deviation. I tested it on 10 years of Apple stock data — and ran into a question my professor's framing couldn't cleanly answer: is \"risk\" really just volatility?",
    approach: [
      "Built a 10-year monthly OHLCV dataset for AAPL.",
      "Engineered 1-month, 3-month, 6-month, and yearly return series.",
      "Computed mean returns and standard deviations across horizons.",
      "Extended the analysis with confidence intervals — separating \"volatility of returns\" from \"uncertainty in the estimated average return\".",
      "Documented findings in a public write-up.",
    ],
    stack: ["Excel", "Google Sheets", "Time-series modelling"],
    outcomes: [
      "Documented the trade-off: short horizons look noisy, long horizons smooth out — but the estimator gets less certain.",
      "Mapped each risk metric to the specific question it answers (volatility vs uncertainty vs downside).",
      "Public write-up shared on LinkedIn; 1,887 impressions on the follow-up confidence-intervals post.",
    ],
  },
  {
    slug: "gurucool-recsys",
    number: "15",
    title: "Gurucool recommender",
    client: "Gurucool XYZ Pvt Ltd",
    year: "2022–23",
    role: "Data Analyst (part-time)",
    category: "client",
    oneLiner: "A recommender for a short-video feed, shipped in an app with around 50,000 monthly users.",
    summary:
      "I worked part-time at an early-stage education startup in New Delhi alongside my BSc. With a colleague I built the recommender for its short-video feed and its course catalogue. The app's reach was the company's result, not mine.",
    tags: ["Python", "Recommender systems", "FastAPI", "PostgreSQL", "Power BI"],
    metrics: [
      { label: "Role", value: "Part-time, 2022–23" },
      { label: "App reach (team outcome)", value: "~50,000 MAU" },
    ],
    problem:
      "The feed had to learn from what people watch and still show them something new.",
    approach: [
      "Collaborative filtering with SVD, blended with a popularity score I designed from likes, views and comments.",
      "Delivered the feed model to the platform team, who put it in production, and the course version as a FastAPI service.",
      "Integrated the OpenAI GPT API for an in-app Q&A chatbot in the early ChatGPT era.",
      "Set up Clarity and GA4 tracking with the tech team and built the dashboards management used.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "OpenAI API", "Power BI", "Looker Studio", "Microsoft Clarity"],
    outcomes: [
      "The model reached live users.",
      "My analysis of app behaviour fed into the redesign.",
      "Co-wrote an internal paper on the method. It was never published, and the code stayed with the company.",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.highlight);
export const otherProjects = projects.filter((p) => !p.highlight);
