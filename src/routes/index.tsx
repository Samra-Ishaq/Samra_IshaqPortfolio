import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Workflow,
  FileText,
  Sparkles,
  Zap,
  Shield,
  Clock,
  Target,
  Users,
  Layers,
  Mail,
  Linkedin,
  Play,
  Plus,
  Mic,
  X,
  Youtube,
  FileDown,
  BrainCircuit,
  Search,
  BarChart3,
  Send,
  Loader2,
  MessageSquare,
  Database,
  CalendarCheck,
  Utensils,
  PhoneCall,
  CheckCircle2,

} from "lucide-react";
import workflowImg from "@/assets/n8n-workflow.png.asset.json";
import coursePdfImg from "@/assets/course-pdf.png.asset.json";
import restaurantWorkflowImg from "@/assets/restaurant-workflow.png.asset.json";
import restaurantSheetImg from "@/assets/restaurant-booking-sheet.png.asset.json";
import restaurantEmailImg from "@/assets/restaurant-confirmation-email.png.asset.json";
import vapiWorkflowImg from "@/assets/vapi-workflow.png.asset.json";
import vapiDashboardImg from "@/assets/vapi-dashboard.png.asset.json";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* ----------------------------- data ----------------------------- */

const stats = [
  { value: "120+", label: "workflows automated" },
  { value: "18k+", label: "hours saved" },
  { value: "40+", label: "AI agents deployed" },
  { value: "99%", label: "client satisfaction" },
];

const stack = [
  "OpenAI", "Claude", "Gemini", "n8n", "Make", "Zapier", "Supabase",
  "HubSpot", "Airtable", "Slack", "Twilio", "WhatsApp", "Stripe",
  "PostgreSQL", "Notion", "Vapi", "ElevenLabs",
];

const pillars = [
  { title: "AI Strategy", body: "Architect systems around ROI, not hype." },
  { title: "Rapid Delivery", body: "Ship a working automation in 2–4 weeks." },
  { title: "Enterprise-grade", body: "Observability, guardrails, SLAs." },
  { title: "Measurable Impact", body: "Every workflow tied to a KPI." },
];

const layers = [
  {
    n: "01",
    icon: Mic,
    title: "Voice AI Solutions",
    body: "Inbound and outbound calling, appointment booking, customer support and conversational agents that sound human.",
    tags: ["Vapi", "Retell", "Twilio", "Deepgram"],
  },
  {
    n: "02",
    icon: Workflow,
    title: "Workflow Automation",
    body: "n8n, Make.com, APIs and webhooks orchestrating end-to-end business processes with full observability.",
    tags: ["n8n", "Make", "Zapier", "APIs"],
  },
  {
    n: "03",
    icon: Users,
    title: "CRM & Sales Automation",
    body: "Lead qualification, follow-ups, pipeline updates and customer engagement that never sleeps.",
    tags: ["HubSpot", "Salesforce", "Pipedrive", "GoHighLevel"],
  },
  {
    n: "04",
    icon: FileText,
    title: "Invoice & ERP Automation",
    body: "OCR-powered extraction, LLM validation and ERP synchronisation — closing the loop from PDF to ledger.",
    tags: ["OCR", "GPT-4o", "NetSuite", "QuickBooks"],
  },
];

const flows = [
  {
    kicker: "Voice AI",
    title: "Voice Scheduling Assistant",
    steps: [
      ["Incoming call", "Twilio"],
      ["Speech-to-text", "Deepgram"],
      ["Intent · response", "GPT-4o"],
      ["Book meeting", "Google Calendar"],
    ],
  },
  {
    kicker: "Hospitality",
    title: "Restaurant Ordering AI",
    steps: [
      ["Customer order", "Voice / WhatsApp"],
      ["Menu lookup", "Vector DB"],
      ["Voice agent", "Vapi"],
      ["Kitchen dispatch", "POS webhook"],
    ],
  },
  {
    kicker: "Finance",
    title: "Invoice Processing AI",
    steps: [
      ["Uploaded doc", "Email / Drive"],
      ["Extract data", "OCR"],
      ["Validate", "LLM rules"],
      ["Post to ERP", "NetSuite"],
    ],
  },
  {
    kicker: "HR",
    title: "Recruitment Screening",
    steps: [
      ["CV received", "ATS"],
      ["Parse & rank", "LLM"],
      ["Screening call", "Voice agent"],
      ["Shortlist", "Slack · Notion"],
    ],
  },
];

const projects = [
  {
    tag: "Sales · CRM",
    title: "AI Lead Generation System",
    body: "SDR team drowning in unqualified leads, 4-hour response SLA missed daily.",
    pipeline: ["Inbound", "Enrich", "Score", "Personalise", "Outreach", "CRM sync"],
    metrics: [["-96%", "Response time"], ["+212%", "Meetings booked"], ["-58%", "Cost per lead"]],
  },
  {
    tag: "Voice AI",
    title: "Voice Appointment Booking Agent",
    body: "Missed after-hours calls costing a med-spa chain $40k monthly in lost bookings.",
    pipeline: ["Call", "STT", "Intent", "Availability", "Book", "SMS confirm"],
    metrics: [["24/7", "Availability"], ["32%", "Booking rate"], ["$41k/mo", "Revenue recovered"]],
  },
  {
    tag: "Hospitality",
    title: "Restaurant Ordering Assistant",
    body: "Peak-hour phone orders bottlenecked front-of-house, order errors 12%.",
    pipeline: ["Call", "Menu", "Confirm", "POS", "Kitchen"],
    metrics: [["3×", "Throughput"], ["-88%", "Order errors"], ["+18%", "Avg ticket"]],
  },
  {
    tag: "Finance · ERP",
    title: "AI Invoice Processing Pipeline",
    body: "AP team manually keying 1,800 invoices/month with 3-day approval cycle.",
    pipeline: ["Ingest", "OCR", "Validate", "Match PO", "Post ERP"],
    metrics: [["70%", "Auto-posted"], ["-94%", "Cycle time"], ["-40%", "AP cost"]],
  },
  {
    tag: "HR",
    title: "Recruitment Screening Automation",
    body: "800 applications per role, recruiters spending 60% of week on first-round screens.",
    pipeline: ["CV in", "Rank", "Call", "Score", "Shortlist"],
    metrics: [["-75%", "Time saved"], ["-42%", "Time-to-hire"], ["-31%", "Cost per hire"]],
  },
  {
    tag: "Revenue Ops",
    title: "CRM Follow-up Automation",
    body: "38% of qualified deals stalling after first meeting due to inconsistent follow-up.",
    pipeline: ["Trigger", "Context", "Draft", "Approve", "Send", "Log"],
    metrics: [["+34%", "Deal velocity"], ["+19%", "Win rate"], ["-52%", "Stalled deals"]],
  },
];

const edges = [
  { icon: Zap, title: "Ship in 30 days", body: "From discovery to production in weeks, not quarters." },
  { icon: Shield, title: "Enterprise-grade craft", body: "Systems built to scale — logging, retries, guardrails." },
  { icon: Target, title: "ROI-focused", body: "Every automation mapped to revenue or cost saved." },
  { icon: Clock, title: "24/7 digital workforce", body: "AI agents that never sleep, never call in sick." },
  { icon: Layers, title: "Full-stack AI", body: "LLMs, voice, RAG, orchestration — one accountable owner." },
  { icon: Users, title: "Long-term partner", body: "Handover, docs, and support that outlast the launch." },
];

const alpha = [
  { letter: "A", title: "Audit", body: "Map every process, tool, and bottleneck. Identify highest-ROI targets." },
  { letter: "L", title: "Layout", body: "Architect the AI stack — agents, orchestration, integrations, guardrails." },
  { letter: "P", title: "Prototype", body: "Build a working slice in days. Test, measure, iterate with real data." },
  { letter: "H", title: "Harden", body: "Scale, monitor, and secure. Observability, retries, human-in-the-loop." },
  { letter: "A", title: "Amplify", body: "Expand across teams, compound ROI, and unlock the next automation." },
];

const impact = [
  ["Efficiency", "70%", "Time saved"],
  ["Response", "24/7", "AI availability"],
  ["Growth", "3×", "Lead conversion"],
  ["ROI", "40%", "Cost reduction"],
];

const faqs = [
  { q: "How fast can you ship an automation?", a: "Most single workflows go live in 2 weeks. Multi-system builds ship in 4–6 weeks." },
  { q: "Which platforms do you build on?", a: "n8n, Make, Zapier, Vapi, Retell, OpenAI, Claude, Supabase, HubSpot, Airtable and more — chosen per use case." },
  { q: "Do you offer ongoing support?", a: "Yes. Every launch includes documentation, handover, and a monthly retainer option for iteration and monitoring." },
  { q: "How is pricing structured?", a: "Fixed-scope engagements per workflow, with optional monthly retainers for evolution and observability." },
  { q: "Do you sign NDAs and DPAs?", a: "Absolutely — standard practice for every engagement involving proprietary data." },
];

/* ---------------------------- component ---------------------------- */

function Portfolio() {
  return (
    <div className="min-h-screen glow-bg text-foreground">
      <Nav />
      <Hero />
      <StackMarquee />
      <About />
      <Layers4 />
      <Flows />
      <Projects />
      <CaseStudy />
      <RestaurantCaseStudy />
      <VoiceAgentCaseStudy />
      <Edges />
      <Alpha />
      <Impact />
      <Faq />
      <Contact />
      <Footer />
    </div>
  );
}

/* ------------------------------- nav ------------------------------- */

function Nav() {
  const links: [string, string][] = [
    ["About", "#about"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Process", "#process"],
    ["FAQ", "#faq"],
  ];
  return (
    <header className="sticky top-4 z-50 px-4">
      <nav className="container-page flex items-center justify-between gap-4 rounded-full border border-border/60 bg-card/70 px-3 py-2 backdrop-blur-xl shadow-sm">
        <a href="#top" className="flex items-center gap-2 pl-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-cream">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-sm tracking-tight">Samra Ishaq</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map(([l, h], i) => (
            <li key={l}>
              <a href={h} className="group flex flex-col items-center rounded-full px-3 py-1 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground">
                <span className="font-mono text-[10px] text-coral/80 group-hover:text-coral leading-none">[0{i + 1}]</span>
                <span className="leading-none">{l}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-cream transition hover:opacity-90">
          {""}
          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </a>
      </nav>
    </header>
  );
}


/* ------------------------------ hero ------------------------------ */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-bg opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]" />
      <div aria-hidden className="pointer-events-none absolute left-6 top-24 -z-10 hidden font-mono text-[11px] text-muted-foreground/40 lg:block">{'<Component />'}</div>
      <div aria-hidden className="pointer-events-none absolute right-10 top-40 -z-10 hidden font-mono text-[11px] text-muted-foreground/30 lg:block">useEffect(() =&gt; {'{ automate() }'}, [])</div>
      <div aria-hidden className="pointer-events-none absolute bottom-6 left-6 -z-10 hidden font-mono text-[11px] text-muted-foreground/40 lg:block">&gt; npm run dev — ready in 412ms</div>
      <div className="container-page grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="animate-fade-up">
          <span className="chip">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-coral" />
            AVAILABLE FOR NEW PROJECTS
          </span>
          <h1 className="mt-6 text-[clamp(48px,8vw,78px)] leading-[0.9] tracking-[-0.03em]">
            <span className="animate-fade-up inline-block" style={{ animationDelay: "0ms" }}>
              Samra Ishaq.
            </span>
            <br />
            <span className="animate-fade-up inline-block text-coral" style={{ animationDelay: "150ms" }}>
              AI Automation Engineer.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            I design AI agents, n8n workflows, and voice automations that quietly run the
            unglamorous parts of your business — so your team can focus on the work that
            actually moves the needle.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream shadow-lg shadow-ink/20 transition hover:opacity-90">
              Book a Discovery Call
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-3 text-sm font-medium backdrop-blur transition hover:bg-card">
              <Play className="h-3.5 w-3.5 fill-current" />
              View Projects
            </a>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl md:text-3xl">{s.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <DeveloperCard />
      </div>
    </section>
  );
}

/* --------------------- developer profile card --------------------- */

function DeveloperCard() {
  const infoRows: [string, string][] = [
    ["Name", "Samra Ishaq"],
    ["Role", "AI Automation Engineer"],
    ["Location", "Pakistan"],
    ["Specialization", "AI Agents & Workflow Automation"],
    ["Projects", "15+"],
    ["Experience", "AI Automation & n8n"],
  ];
  const pills = [
    "n8n", "OpenAI", "Vapi", "LangChain", "Google Sheets",
    "Google Calendar", "Gmail API", "JavaScript", "APIs",
    "AI Agents", "Workflow Automation", "RAG",
  ];

  return (
    <div className="relative animate-fade-up [animation-delay:120ms]">
      {/* soft glow */}
      <div aria-hidden className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-coral/10 blur-3xl" />

      {/* code editor window */}
      <div className="group rounded-2xl border border-border/70 bg-card/70 shadow-2xl shadow-ink/10 backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 hover:shadow-ink/20">
        {/* title bar */}
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">developer.js</span>
          <span className="font-mono text-[10px] text-muted-foreground/60">UTF-8</span>
        </div>

        {/* code body */}
        <pre className="overflow-x-auto px-5 py-4 font-mono text-[12.5px] leading-relaxed md:text-[13px]">
<code>
<span className="text-muted-foreground/60">1  </span><span className="text-fuchsia-500">const</span> <span className="text-sky-600">developer</span> <span className="text-muted-foreground">=</span> {'{'}
{'\n'}<span className="text-muted-foreground/60">2    </span><span className="text-coral">name</span><span className="text-muted-foreground">:</span> <span className="text-emerald-600">"Samra Ishaq"</span><span className="text-muted-foreground">,</span>
{'\n'}<span className="text-muted-foreground/60">3    </span><span className="text-coral">role</span><span className="text-muted-foreground">:</span> <span className="text-emerald-600">"AI Automation Engineer"</span><span className="text-muted-foreground">,</span>
{'\n'}<span className="text-muted-foreground/60">4    </span><span className="text-coral">expertise</span><span className="text-muted-foreground">: [</span>
{'\n'}<span className="text-muted-foreground/60">5      </span><span className="text-emerald-600">"AI Agents"</span><span className="text-muted-foreground">,</span>
{'\n'}<span className="text-muted-foreground/60">6      </span><span className="text-emerald-600">"n8n Automation"</span><span className="text-muted-foreground">,</span>
{'\n'}<span className="text-muted-foreground/60">7      </span><span className="text-emerald-600">"Workflow Design"</span><span className="text-muted-foreground">,</span>
{'\n'}<span className="text-muted-foreground/60">8      </span><span className="text-emerald-600">"Prompt Engineering"</span>
{'\n'}<span className="text-muted-foreground/60">9    </span><span className="text-muted-foreground">],</span>
{'\n'}<span className="text-muted-foreground/60">10   </span><span className="text-coral">tools</span><span className="text-muted-foreground">: [</span>
{'\n'}<span className="text-muted-foreground/60">11     </span><span className="text-emerald-600">"n8n"</span><span className="text-muted-foreground">,</span>
{'\n'}<span className="text-muted-foreground/60">12     </span><span className="text-emerald-600">"OpenAI"</span><span className="text-muted-foreground">,</span>
{'\n'}<span className="text-muted-foreground/60">13     </span><span className="text-emerald-600">"Vapi"</span><span className="text-muted-foreground">,</span>
{'\n'}<span className="text-muted-foreground/60">14     </span><span className="text-emerald-600">"Google Workspace APIs"</span>
{'\n'}<span className="text-muted-foreground/60">15   </span><span className="text-muted-foreground">],</span>
{'\n'}<span className="text-muted-foreground/60">16   </span><span className="text-coral">status</span><span className="text-muted-foreground">:</span> <span className="text-emerald-600">"Available for Projects"</span>
{'\n'}<span className="text-muted-foreground/60">17 </span>{'}'}
</code>
        </pre>
      </div>

      {/* info panel */}
      <div className="mt-4 rounded-2xl border border-border/70 bg-card/70 p-5 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            profile.meta
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Available for Freelance
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {infoRows.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-3 border-b border-dashed border-border/50 pb-2 last:border-0 sm:last:border-b">
              <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{k}</dt>
              <dd className="text-right text-sm font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        {/* tech pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {pills.map((p) => (
            <span
              key={p}
              className="rounded-full border border-border/70 bg-background/60 px-3 py-1 text-[11px] font-medium text-foreground/80 transition hover:border-coral/50 hover:text-coral"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}


/* --------------------------- stack marquee --------------------------- */

function StackMarquee() {
  const row = [...stack, ...stack];
  return (
    <section className="border-y border-border/50 bg-black py-6">
      <div className="container-page">
        <p className="text-center text-[11px] uppercase tracking-[0.3em] text-white/80">
          Stack orchestrated across
        </p>
      </div>
      <div className="mt-5 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-6 pr-6 font-mono text-sm uppercase tracking-[0.15em] text-white/90">
          {row.map((n, i) => (
            <span key={i} className="flex items-center gap-6 whitespace-nowrap">
              {n}
              <span className="text-white/60">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ------------------------------ about ------------------------------ */

function About() {
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="chip"><span className="section-num">[01] /</span>About</p>
          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl">
            AI systems that <span className="text-coral">pay for themselves.</span>
          </h2>
        </div>
        <div>
          <p className="text-lg text-muted-foreground">
            I'm Samra Ishaq — an AI Automation Engineer helping ambitious teams replace repetitive
            work with intelligent systems. From voice agents that qualify leads 24/7, to n8n
            pipelines orchestrating your CRM, calendar, and inbox — every build is measured in
            hours saved, deals closed, and cost removed.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[["5+", "years in automation"], ["40+", "systems in production"], ["12+", "industries served"]].map(([v, l]) => (
              <div key={l} className="rounded-2xl border border-border/60 bg-card/60 p-4 backdrop-blur">
                <div className="font-display text-2xl md:text-3xl">{v}</div>
                <div className="mt-1 text-xs text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {pillars.map((p) => (
              <div key={p.title} className="flex items-start gap-3 rounded-2xl border border-border/60 bg-background/40 p-4">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-coral/15 text-coral">
                  <Sparkles className="h-3 w-3" />
                </span>
                <div>
                  <div className="text-sm font-semibold">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- services / layers ------------------------- */

function Layers4() {
  return (
    <section id="services" className="py-14 md:py-20">
      <div className="container-page">
        <p className="chip"><span className="section-num">[02] /</span>What I build</p>
        <h2 className="mt-5 max-w-3xl text-4xl md:text-5xl lg:text-6xl">
          Four layers of your AI <span className="text-coral">operating system.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Composable services that plug into your existing stack — deployed in weeks, not quarters.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {layers.map((l) => (
            <article key={l.title} className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/70 p-6 transition hover:border-coral/40 hover:shadow-xl hover:shadow-coral/5 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-muted-foreground">{l.n}</span>
                <l.icon className="h-5 w-5 text-coral" />
              </div>
              <h3 className="mt-6 text-2xl md:text-3xl">{l.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground md:text-base">{l.body}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {l.tags.map((t) => (
                  <span key={t} className="rounded-full border border-border/60 bg-background/60 px-2.5 py-1 text-[11px] text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- flows ------------------------------- */

function Flows() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-page">
        <p className="chip"><span className="section-num">[03] /</span>Workflow orchestration</p>
        <h2 className="mt-5 max-w-3xl text-4xl md:text-5xl lg:text-6xl">
          Systems, <span className="text-coral">not scripts.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Every automation ships as a versioned, observable workflow — with retries, guardrails
          and a human-in-the-loop where it matters.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {flows.map((f) => (
            <div key={f.title} className="rounded-3xl border border-border/60 bg-card/70 p-6 md:p-8">
              <span className="chip">{f.kicker}</span>
              <h3 className="mt-4 text-2xl md:text-3xl">{f.title}</h3>
              <ol className="mt-6 space-y-3">
                {f.steps.map(([step, tool], i) => (
                  <li key={step} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/50 p-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-mono text-[11px] text-cream">
                      0{i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium">{step}</div>
                    </div>
                    <span className="shrink-0 rounded-full bg-coral/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-coral">
                      {tool}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ projects ------------------------------ */

function Projects() {
  return (
    <section id="projects" className="py-14 md:py-20">
      <div className="container-page">
        <p className="chip"><span className="section-num">[04] /</span>Selected work</p>
        <h2 className="mt-5 max-w-3xl text-4xl md:text-5xl lg:text-6xl">
          Automation systems <span className="text-coral">shipped to production.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Each system replaces hours of human busywork with measurable business outcomes.
        </p>

        <div className="mt-12 space-y-4">
          {projects.map((p) => (
            <article key={p.title} className="group grid gap-6 rounded-3xl border border-border/60 bg-card/70 p-6 transition hover:border-coral/40 md:grid-cols-[1.2fr_1fr] md:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="chip">{p.tag}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground transition group-hover:text-coral">
                    open <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="mt-4 text-2xl md:text-3xl">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground md:text-base">{p.body}</p>
                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  {p.pipeline.map((s, i) => (
                    <span key={s} className="flex items-center gap-1.5">
                      <span className="rounded-full border border-border/60 bg-background/60 px-2.5 py-1 text-[11px]">
                        {s}
                      </span>
                      {i < p.pipeline.length - 1 && <ArrowRight className="h-3 w-3 text-muted-foreground" />}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 self-center">
                {p.metrics.map(([v, l]) => (
                  <div key={l} className="rounded-2xl border border-border/60 bg-background/60 p-4 text-center">
                    <div className="font-display text-xl text-coral md:text-2xl">{v}</div>
                    <div className="mt-1 text-[11px] text-muted-foreground">{l}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- edges -------------------------------- */

function Edges() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-page">
        <p className="chip"><span className="section-num"></span>Why choose me</p>
        <h2 className="mt-5 max-w-3xl text-4xl md:text-5xl lg:text-6xl">
          The operator's edge for <span className="text-coral">AI automation.</span>
        </h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {edges.map((e) => (
            <div key={e.title} className="rounded-3xl border border-border/60 bg-card/70 p-6">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-coral/10 text-coral">
                <e.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-xl">{e.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- alpha ------------------------------- */

function Alpha() {
  return (
    <section id="process" className="py-14 md:py-20">
      <div className="container-page">
        <p className="chip"><span className="section-num"></span>My process</p>
        <h2 className="mt-5 max-w-3xl text-4xl md:text-5xl lg:text-6xl">
          The <span className="text-coral">A.L.P.H.A</span> framework.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          A repeatable, five-stage engagement built to de-risk AI adoption and compound ROI.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {alpha.map((s, i) => (
            <div key={s.title} className="rounded-3xl border border-border/60 bg-card/70 p-6">
              <div className="text-[11px] font-mono text-muted-foreground">Step 0{i + 1}</div>
              <div className="mt-4 font-display text-5xl text-coral">{s.letter}</div>
              <div className="mt-2 text-lg font-semibold">{s.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- case study ---------------------------- */

const caseStudyFeatures = [
  { icon: BrainCircuit, title: "AI Curriculum Generation", body: "GPT-powered agent structures a week-by-week learning roadmap with objectives and outcomes." },
  { icon: Search, title: "YouTube Search & Ranking", body: "Queries the YouTube Data API and ranks results by relevance, freshness and authority." },
  { icon: BarChart3, title: "Channel Statistics Analysis", body: "Fetches subscriber counts, view velocity and engagement to pick trustworthy creators." },
  { icon: FileDown, title: "PDF Generation", body: "Renders the curriculum to a polished PDF via HTML → PDF.co with branded typography." },
  { icon: Send, title: "Automated Email Delivery", body: "Ships the finished course straight to the learner's inbox through Gmail integration." },
];


function CaseStudy() {
  const [lightbox, setLightbox] = useState<null | { src: string; alt: string }>(null);

  return (
    <section id="case-study" className="py-14 md:py-20">
      <div className="container-page">
        <div className="animate-fade-up max-w-3xl">
          <p className="chip">
            <span className="section-num"></span>
            <Youtube className="h-3.5 w-3.5 text-coral" />
            Case study
          </p>
          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl">
            YouTube Course <span className="text-coral">Generator Agent.</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground md:text-lg">
            An AI-powered n8n automation that transforms any learning topic into a complete
            roadmap — searching YouTube, ranking videos with AI, building a curriculum,
            generating a polished PDF and emailing it to the learner.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          {/* Left column — media */}
          <div className="flex flex-col gap-6 animate-fade-up">
            <MediaCard
              label="n8n Workflow"
              caption="Form Trigger → Search YouTube → Rank Videos → AI Agent → PDF Generator → Email Delivery"
              src={workflowImg.url}
              alt="n8n workflow diagram for YouTube Course Generator"
              onOpen={() => setLightbox({ src: workflowImg.url, alt: "n8n workflow diagram" })}
            />
            <MediaCard
              label="Generated Course PDF"
              caption="AI-generated 7-day CSS learning roadmap with statistics and lesson breakdown."
              src={coursePdfImg.url}
              alt="Generated PDF output preview"
              onOpen={() => setLightbox({ src: coursePdfImg.url, alt: "Generated PDF output" })}
              tall
            />
          </div>

          {/* Right column — content */}
          <div className="flex flex-col gap-6 animate-fade-up">
            <InfoBlock title="Overview">
              A single form submission kicks off an autonomous n8n workflow that researches a
              topic on YouTube, curates the best videos, drafts a week-by-week curriculum with
              an LLM, and delivers a designed PDF to the requester — end to end, hands-off.
            </InfoBlock>

            <InfoBlock title="Problem">
              Self-learners waste hours cross-referencing YouTube videos, judging credibility
              and stitching together a coherent syllabus. There's no fast way to go from
              "I want to learn X" to a structured, trustworthy plan.
            </InfoBlock>

            <InfoBlock title="Solution">
              A composable AI agent pipeline: YouTube Data API for discovery, an OpenAI
              reasoning step for ranking and curriculum design, structured output parsing for
              reliability, and PDF.co + Gmail for delivery — orchestrated end-to-end in n8n.
            </InfoBlock>

            <div className="rounded-3xl border border-border/60 bg-card/70 p-6 backdrop-blur-xl shadow-sm">
              <h3 className="font-display text-xl">Key Features</h3>
              <ul className="mt-5 grid gap-3">
                {caseStudyFeatures.map(({ icon: Icon, title, body }) => (
                  <li key={title} className="group flex items-start gap-3 rounded-2xl border border-transparent p-3 transition hover:-translate-y-0.5 hover:border-border/60 hover:bg-background/60">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink text-cream">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold">{title}</div>
                      <div className="mt-0.5 text-sm text-muted-foreground">{body}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md animate-fade-up"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-cream text-ink transition hover:scale-105"
            onClick={() => setLightbox(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[90vh] max-w-6xl rounded-2xl border border-border/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

/* ---------------------- restaurant case study ---------------------- */

const restaurantFeatures = [
  { icon: Database, title: "Google Drive RAG Pipeline", body: "Menus, policies and FAQs auto-embedded into a Supabase Vector Store the moment they land in Drive." },
  { icon: MessageSquare, title: "AI Support Agent", body: "OpenAI-powered agent with memory answers guest questions, recommends dishes and handles small talk in natural language." },
  { icon: CalendarCheck, title: "Reservation Booking", body: "Checks table availability, collects guest details and writes confirmed reservations straight into Google Sheets." },
  { icon: Send, title: "Confirmation Emails", body: "Sends a branded Gmail confirmation to the customer the instant a booking is created." },
  { icon: Utensils, title: "Menu Recommendations", body: "Grounded retrieval over the restaurant's live menu so suggestions always match what's actually being served." },
];

function RestaurantCaseStudy() {
  const [lightbox, setLightbox] = useState<null | { src: string; alt: string }>(null);

  return (
    <section id="restaurant-case-study" className="py-14 md:py-20">
      <div className="container-page">
        <div className="animate-fade-up max-w-3xl">
          <p className="chip">
            <span className="section-num"></span>
            <MessageSquare className="h-3.5 w-3.5 text-coral" />
            AI Customer Support & Reservation Booking Chatbot
          </p>
          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl">
            Restaurant AI <span className="text-coral">Receptionist.</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground md:text-lg">
            A Google Drive RAG pipeline built in n8n — restaurant menus, policies and FAQs are
            automatically embedded into a Supabase Vector Store, letting an AI Agent (OpenAI +
            Memory) deliver instant customer support, recommend menu items, check table
            availability and create reservations directly in Google Sheets.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          {/* Left column — workflow */}
          <div className="flex flex-col gap-6 animate-fade-up">
            <MediaCard
              label="n8n Workflow"
              caption="&nbsp;AI Restaurant Receptionist workflow built with n8n"
              src={restaurantWorkflowImg.url}
              alt="n8n workflow for the Restaurant AI Receptionist"
              onOpen={() => setLightbox({ src: restaurantWorkflowImg.url, alt: "Restaurant AI Receptionist workflow" })}
            />
          </div>

          {/* Right column — outputs */}
          <div className="flex flex-col gap-6 animate-fade-up">
            <MediaCard
              label="Reservation Database"
              caption="Google Sheets · Reservation database automatically updated after every booking"
              src={restaurantSheetImg.url}
              alt="Google Sheets reservation database"
              onOpen={() => setLightbox({ src: restaurantSheetImg.url, alt: "Google Sheets reservation database" })}
            />
            <MediaCard
              label="Confirmation Email"
              caption="Gmail · Automatic reservation confirmation email sent to the customer"
              src={restaurantEmailImg.url}
              alt="Gmail reservation confirmation email"
              onOpen={() => setLightbox({ src: restaurantEmailImg.url, alt: "Gmail reservation confirmation email" })}
            />
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <div className="flex flex-col gap-6 animate-fade-up">
            <InfoBlock title="Overview">
              A conversational AI receptionist that never sleeps — it answers menu and policy
              questions grounded in the restaurant's own documents, and closes the loop by
              booking tables and emailing confirmations without any human handoff.
            </InfoBlock>

            <InfoBlock title="Problem">
              Restaurants lose bookings and repeat the same answers hundreds of times a week.
              Staff can't watch DMs, email and phones at once, and generic chatbots hallucinate
              menu items they don't actually serve.
            </InfoBlock>

            <InfoBlock title="Solution">
              A Google Drive → Supabase Vector Store RAG pipeline feeds an OpenAI agent with
              memory. Tools on the agent read live availability and write reservations to
              Google Sheets, then Gmail fires a confirmation — every step orchestrated in n8n.
            </InfoBlock>
          </div>

          <div className="flex flex-col gap-6 animate-fade-up">
            <div className="rounded-3xl border border-border/60 bg-card/70 p-6 backdrop-blur-xl shadow-sm">
              <h3 className="font-display text-xl">Key Features</h3>
              <ul className="mt-5 grid gap-3">
                {restaurantFeatures.map(({ icon: Icon, title, body }) => (
                  <li key={title} className="group flex items-start gap-3 rounded-2xl border border-transparent p-3 transition hover:-translate-y-0.5 hover:border-border/60 hover:bg-background/60">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink text-cream">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold">{title}</div>
                      <div className="mt-0.5 text-sm text-muted-foreground">{body}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md animate-fade-up"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-cream text-ink transition hover:scale-105"
            onClick={() => setLightbox(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[90vh] max-w-6xl rounded-2xl border border-border/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

const voiceAgentSteps = [
  { title: "Inbound call", body: "Caller dials the Vapi phone number and reaches the AI voice agent." },
  { title: "n8n webhook trigger", body: "Vapi sends the call intent to n8n as a webhook payload." },
  { title: "Check calendar availability", body: "n8n queries Google Calendar for open slots in real time." },
  { title: "Book appointment", body: "The confirmed slot is written back to Google Calendar as an event." },
  { title: "Log to Google Sheets", body: "Caller details, intent and outcome are appended to the care team's sheet." },
  { title: "Confirmation to caller", body: "Vapi speaks the confirmation back to the caller before ending the call." },
];

const voiceAgentTags = ["Vapi", "n8n", "Google Calendar", "Google Sheets", "Voice AI"];

const voiceAgentStats = [
  { value: "24/7", label: "call coverage" },
  { value: "0", label: "missed bookings" },
  { value: "100%", label: "calls logged" },
];

function VoiceAgentCaseStudy() {
  const [lightbox, setLightbox] = useState<null | { src: string; alt: string }>(null);

  return (
    <section id="voice-agent-case-study" className="py-14 md:py-20">
      <div className="container-page">
        {/* Hero */}
        <div className="animate-fade-up max-w-3xl">
          <p className="chip">
            <span className="section-num"></span>
            <PhoneCall className="h-3.5 w-3.5 text-coral" />
            Voice AI · Appointment Scheduling
          </p>
          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl">
            AI Voice Agent — Appointment Scheduler{" "}
            <span className="text-coral">and Customer Care.</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground md:text-lg">
            A Vapi-powered voice agent wired through n8n that checks calendar availability in
            real time, books appointments on Google Calendar, and logs every call into Google
            Sheets for the care team.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {voiceAgentTags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border/60 bg-card/70 px-3 py-1 text-xs font-medium text-foreground/80 backdrop-blur"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Overview */}
        <div className="mt-12 animate-fade-up">
          <InfoBlock title="Overview">
            Care teams lose revenue and trust every time a call rings out — manual scheduling
            spreads bookings across notebooks and inboxes, and nobody has a clean record of who
            called or why. This voice agent answers every call, negotiates a slot on the real
            Google Calendar, and drops a structured row into Google Sheets so the team has a
            live, auditable log of every conversation.
          </InfoBlock>
        </div>

        {/* How it works */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div className="animate-fade-up">
            <p className="section-label">
              <span className="section-num"></span> How it works
            </p>
            <h3 className="mt-3 font-display text-2xl md:text-3xl">From ring to confirmation.</h3>
            <ol className="mt-6 flex flex-col gap-4">
              {voiceAgentSteps.map((step, i) => (
                <li
                  key={step.title}
                  className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-card/70 p-4 backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink font-mono text-xs text-cream">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">{step.title}</div>
                    <div className="mt-0.5 text-sm text-muted-foreground">{step.body}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="animate-fade-up">
            <MediaCard
              label="n8n workflow"
              caption="n8n workflow diagram for the Vapi appointment scheduler"
              src={vapiWorkflowImg.url}
              alt="n8n workflow diagram for the Vapi appointment scheduler"
              onOpen={() =>
                setLightbox({
                  src: vapiWorkflowImg.url,
                  alt: "n8n workflow diagram for the Vapi appointment scheduler",
                })
              }
            />
            <img
              id="workflow-diagram"
              src={vapiWorkflowImg.url}
              alt="n8n workflow diagram for the Vapi appointment scheduler"
              className="sr-only"
            />
          </div>
        </div>

        {/* See it in action */}
        <div className="mt-16 animate-fade-up">
          <p className="section-label">
            <span className="section-num"></span> SEE IT IN ACTION
          </p>
          <h3 className="mt-3 font-display text-2xl md:text-3xl">Inside the Vapi cockpit.</h3>

          <figure className="mt-6 overflow-hidden rounded-3xl border border-border/60 bg-card/70 p-3 shadow-sm backdrop-blur-xl">
            <div className="relative w-full overflow-hidden rounded-2xl bg-background aspect-video max-w-full">
              <img
                id="vapi-demo-image"
                src={vapiDashboardImg.url}
                alt="Vapi dashboard showing assistant configuration and call transcript"
                loading="lazy"
                onClick={() =>
                  setLightbox({
                    src: vapiDashboardImg.url,
                    alt: "Vapi dashboard showing assistant configuration and call transcript",
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover object-center transition duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="px-2 pb-1 pt-3 text-sm text-muted-foreground">
              A look at the Vapi dashboard: assistant config, call transcript, and the resulting
              calendar + sheet update.
            </figcaption>
          </figure>
        </div>

        {/* Results */}
        <div className="mt-16 animate-fade-up">
          <p className="section-label">
            <span className="section-num"></span> Results
          </p>
          <h3 className="mt-3 font-display text-2xl md:text-3xl">Impact for the care team.</h3>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {voiceAgentStats.map((s) => (
              <div
                key={s.label}
                className="rounded-3xl border border-border/60 bg-card/70 p-6 backdrop-blur-xl shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex items-center gap-2 text-coral">
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="font-mono text-[10px] uppercase tracking-wider">Impact</span>
                </div>
                <div className="mt-3 font-display text-4xl md:text-5xl">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md animate-fade-up"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-cream text-ink transition hover:scale-105"
            onClick={() => setLightbox(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[90vh] max-w-6xl rounded-2xl border border-border/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}



function MediaCard({
  label, caption, src, alt, onOpen, tall,
}: { label: string; caption: string; src: string; alt: string; onOpen: () => void; tall?: boolean }) {
  return (
    <figure className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/70 p-3 backdrop-blur-xl shadow-sm transition hover:shadow-lg">
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-coral/20 via-transparent to-cream-deep/30 opacity-0 transition group-hover:opacity-100" />
      <button
        type="button"
        onClick={onOpen}
        className={`relative block w-full overflow-hidden rounded-2xl bg-background ${tall ? "aspect-[4/5]" : "aspect-[16/8]"}`}
        aria-label={`Open ${label} in lightbox`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-cream opacity-0 backdrop-blur transition group-hover:opacity-100">
          Click to expand
        </span>
      </button>
      <figcaption className="relative px-2 pt-4 pb-2">
        <div className="font-display text-lg">{label}</div>
        <div className="mt-1 text-xs text-muted-foreground md:text-sm">{caption}</div>
      </figcaption>
    </figure>
  );
}

function InfoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative rounded-3xl border border-border/60 bg-card/70 p-6 backdrop-blur-xl shadow-sm transition hover:-translate-y-0.5">
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-coral/10 via-transparent to-transparent opacity-0 transition hover:opacity-100" />
      <h3 className="font-display text-xl">{title}</h3>
      <p className="mt-3 text-sm text-muted-foreground md:text-base">{children}</p>
    </div>
  );
}



function Impact() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-page">
        <p className="chip"><span className="section-num"></span>Measurable impact</p>
        <h2 className="mt-5 max-w-3xl text-4xl md:text-5xl lg:text-6xl">
          Automations that <span className="text-coral">pay for themselves</span> in weeks.
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impact.map(([kicker, v, l]) => (
            <div key={l} className="rounded-3xl border border-border/60 bg-card/70 p-6">
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{kicker}</div>
              <div className="mt-4 font-display text-5xl">{v}</div>
              <div className="mt-2 text-sm text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- faq -------------------------------- */

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-14 md:py-20">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="chip"><span className="section-num"></span>FAQ</p>
          <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl">
            Frequently <span className="text-coral">asked.</span>
          </h2>
        </div>
        <ul className="divide-y divide-border/60 rounded-3xl border border-border/60 bg-card/70">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-medium md:text-lg">{f.q}</span>
                  <Plus className={`h-4 w-4 shrink-0 text-coral transition-transform ${isOpen ? "rotate-45" : ""}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-muted-foreground md:text-base">{f.a}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------ contact ------------------------------ */

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    service: "AI Agents",
    budget: "< $2K",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const updateField = (key: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (status) setStatus(null);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setStatus(null);
    try {
      const response = await fetch("https://neuroflow786786.app.n8n.cloud/webhook/lead-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Failed to send");
      setStatus({ type: "success", text: "Message sent! I'll reply within 24 hours." });
      setFormData({
        fullName: "",
        email: "",
        company: "",
        service: "AI Agents",
        budget: "< $2K",
        message: "",
      });
    } catch {
      setStatus({ type: "error", text: "Something went wrong. Please try again or email me directly." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-14 md:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-border/60 bg-card/70 p-8 md:p-10">
          <p className="chip">Let's talk</p>
          <h2 className="mt-5 text-4xl md:text-5xl">
            Let's build your next <span className="text-coral">AI employee.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            I help businesses automate repetitive work with AI Agents, Voice AI, workflow
            automation, and intelligent business systems — designed to run 24/7 and pay for
            themselves within weeks.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["24h Response", "Free Discovery Call", "AI Automation Expert", "Remote Worldwide"].map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href="mailto:samraishaq929@gmail.com" className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/60 p-4 transition hover:border-coral/40">
              <Mail className="h-4 w-4 text-coral" />
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="truncate text-sm font-medium">samraishaq929@gmail.com</div>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/samraishaq/" className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/60 p-4 transition hover:border-coral/40" target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-4 w-4 text-coral" />
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">LinkedIn</div>
                <div className="truncate text-sm font-medium">linkedin.com/in/samraishaq/</div>
              </div>
            </a>
          </div>
          <div className="mt-8 rounded-2xl border border-dashed border-coral/30 bg-coral/5 p-4">
            <div className="text-xs uppercase tracking-wider text-coral">Availability</div>
            <div className="mt-1 text-sm">Accepting 2 new projects this month</div>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
          className="rounded-3xl border border-border/60 bg-card/70 p-8 md:p-10"
        >
          <div className="text-sm font-semibold">Start a project</div>
          <div className="mt-1 text-xs text-muted-foreground">Tell me about your workflow — I'll reply within 24 hours.</div>

          <div className="mt-6 grid gap-3">
            <Field
              label="Full name"
              placeholder="Jane Doe"
              value={formData.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
            />
            <Field
              label="Email address"
              placeholder="jane@company.com"
              type="email"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
            />
            <Field
              label="Company"
              placeholder="Acme Inc."
              value={formData.company}
              onChange={(e) => updateField("company", e.target.value)}
            />
            <Select
              label="Service required"
              options={["AI Agents", "Voice AI", "Workflow Automation", "CRM Automation", "AI Chatbots", "Custom AI Solution"]}
              value={formData.service}
              onChange={(value) => updateField("service", value)}
            />
            <Select
              label="Project budget"
              options={["< $2K", "$2K – $5K", "$5K – $10K", "$10K – $25K", "$25K+", "Not sure yet"]}
              value={formData.budget}
              onChange={(value) => updateField("budget", value)}
            />
            <div>
              <label className="text-xs font-medium text-muted-foreground">Tell me about your project</label>
              <textarea
                rows={4}
                className="mt-1 w-full rounded-2xl border border-border/60 bg-background/60 px-4 py-3 text-sm outline-none focus:border-coral"
                placeholder="What are you trying to automate?"
                value={formData.message}
                onChange={(e) => updateField("message", e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              onClick={handleSubmit}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Send message <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
            {status && (
              <div className={`rounded-2xl px-4 py-3 text-center text-sm ${status.type === "success" ? "border border-coral/30 bg-coral/10 text-coral" : "border border-red-500/30 bg-red-500/10 text-red-400"}`}>
                {status.text}
              </div>
            )}
            <p className="text-center text-[11px] text-muted-foreground">
              By submitting, you agree to be contacted about your inquiry. No spam, ever.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <input
        {...rest}
        className="mt-1 w-full rounded-full border border-border/60 bg-background/60 px-4 py-3 text-sm outline-none focus:border-coral"
      />
    </div>
  );
}

function Select({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="mt-1 w-full rounded-full border border-border/60 bg-background/60 px-4 py-3 text-sm outline-none focus:border-coral"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

/* ------------------------------ footer ------------------------------ */

function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-cream">
            <Sparkles className="h-3 w-3" />
          </span>
          <span>© {new Date().getFullYear()} Samra Ishaq— AI Automation Engineer</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#about" className="hover:text-foreground">About</a>
          <a href="#projects" className="hover:text-foreground">Projects</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}
