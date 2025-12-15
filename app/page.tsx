import Link from "next/link";

const metrics = [
  { label: "mentors", value: "2,400+" },
  { label: "acceptance rate", value: "6%" },
  { label: "avg response time", value: "< 3h" },
];

const modules = [
  {
    title: "Pairing Engine",
    description:
      "Signal-first matching. Domain, pace, and constraints aligned before the first call.",
    specs: ["mentor graph", "goal vectors", "availability fit"],
    icon: "nodes",
  },
  {
    title: "Briefing Rooms",
    description:
      "Structured sessions with pre-reads, decision logs, and high-bandwidth async follow-ups.",
    specs: ["agenda templates", "decision capture", "artifact review"],
    icon: "brief",
  },
  {
    title: "Feedback Loop",
    description:
      "Tight iteration cycles. Measure outcomes, adjust tactics, and keep velocity.",
    specs: ["weekly deltas", "blocker removal", "skill calibration"],
    icon: "loop",
  },
  {
    title: "Cohort Ops",
    description:
      "Peer pressure without noise. Small cohorts for collaborative growth and accountability.",
    specs: ["micro-cohorts", "review rituals", "shared playbooks"],
    icon: "stack",
  },
];

const steps = [
  {
    title: "Submit signal",
    description:
      "A short intake: current surface area, near-term target, constraints, and working cadence.",
  },
  {
    title: "Match + baseline",
    description:
      "We pair you with an operator who has been in the arena. Baseline metrics and a plan.",
  },
  {
    title: "Execute cycles",
    description:
      "Weekly sprints + async checkpoints. Compress years of learning into weeks.",
  },
];

const fromList = [
  "Stripe",
  "DeepMind",
  "OpenAI",
  "Palantir",
  "Netflix",
  "Figma",
  "Airbnb",
  "Google",
  "Sequoia",
  "MIT",
];

const testimonials = [
  {
    quote:
      "Operator-level guidance. We rewired my roadmap in two sessions and removed three dead ends.",
    name: "Rina K.",
    role: "Product Lead",
    outcome: "Shipped a new onboarding flow in 14 days",
  },
  {
    quote:
      "High-bandwidth mentorship that respects time. Clear feedback, tight loops, no theater.",
    name: "Marcus D.",
    role: "Senior Engineer",
    outcome: "Promoted to Staff with a measurable scope plan",
  },
  {
    quote:
      "Learning at the edge: hard questions, practical answers, and accountability baked in.",
    name: "Leila S.",
    role: "Founder",
    outcome: "Rebuilt pricing + sales motion in 3 weeks",
  },
];

const faqs = [
  {
    q: "What makes this different from generic coaching?",
    a: "We run a repeatable operating system: structured briefs, artifact review, decision logs, and measurable deltas. No motivational filler.",
  },
  {
    q: "Who are the mentors?",
    a: "Builders, researchers, and leaders who have shipped. They’ve been in the arena and know the cost of mistakes.",
  },
  {
    q: "How fast do mentors respond?",
    a: "Async by default. Most threads get a response within hours, not days. We optimize for momentum.",
  },
  {
    q: "Can I change mentors?",
    a: "Yes. If the fit is off, we re-match quickly and keep your artifacts and context intact.",
  },
  {
    q: "Is this for beginners?",
    a: "It works best when you’re already executing. If you’re early, we’ll focus on fundamentals and fast feedback.",
  },
];

function Icon({ name }: { name: (typeof modules)[number]["icon"] }) {
  const common = "h-5 w-5";

  if (name === "nodes") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={common}
        fill="none"
      >
        <path
          d="M7 7h.01M17 7h.01M7 17h.01M17 17h.01"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M7 7l10 0M7 17l10 0M7 7l0 10M17 7l0 10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
      </svg>
    );
  }

  if (name === "brief") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={common}
        fill="none"
      >
        <path
          d="M8 6h8M8 10h8M8 14h5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
      </svg>
    );
  }

  if (name === "loop") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={common}
        fill="none"
      >
        <path
          d="M20 12a8 8 0 0 1-14.3 4.9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M4 12a8 8 0 0 1 14.3-4.9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <path
          d="M5.5 17.2 5 20l2.8-.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 6.8 19 4l-2.8.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={common}
      fill="none"
    >
      <path
        d="M7 7h10M7 12h10M7 17h10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

function HeroVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12]" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.28] mix-blend-soft-light" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-10 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl" />

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div className="text-xs font-medium tracking-[0.18em] text-white/60">
            MISSION LOG
          </div>
          <div className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] font-medium text-white/60">
            live / v0.1
          </div>
        </div>

        <div className="mt-6 grid grid-cols-[1fr_auto] gap-6">
          <div>
            <div className="text-sm font-semibold text-white/90">
              Mentor + Mentee
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Silhouette collaboration with artifact-level feedback. Less talk. More
              execution.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3">
                <div className="text-xs font-medium text-white/70">brief</div>
                <div className="text-xs text-white/55">decision log → updated</div>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3">
                <div className="text-xs font-medium text-white/70">review</div>
                <div className="text-xs text-white/55">artifact diff → 12 notes</div>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3">
                <div className="text-xs font-medium text-white/70">cycle</div>
                <div className="text-xs text-white/55">weekly delta → +1</div>
              </div>
            </div>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 240 280"
            className="h-[240px] w-[190px] self-end text-white/80"
          >
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="rgb(34,211,238)" stopOpacity="0.55" />
                <stop offset="1" stopColor="rgb(129,140,248)" stopOpacity="0.35" />
              </linearGradient>
              <radialGradient id="r" cx="50%" cy="35%" r="65%">
                <stop offset="0" stopColor="white" stopOpacity="0.15" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect x="0" y="0" width="240" height="280" fill="url(#r)" />

            <path
              d="M60 210c0-34 28-62 62-62s62 28 62 62"
              stroke="url(#g)"
              strokeWidth="2"
              strokeOpacity="0.8"
              fill="none"
            />

            <g fill="none" stroke="url(#g)" strokeWidth="2" strokeOpacity="0.9">
              <path d="M82 118c0-20 16-36 36-36s36 16 36 36" />
              <path d="M54 210c0-40 28-72 64-72" strokeOpacity="0.45" />
              <path d="M186 210c0-40-28-72-64-72" strokeOpacity="0.45" />
            </g>

            <g fill="white" fillOpacity="0.12">
              <circle cx="95" cy="78" r="24" />
              <circle cx="145" cy="78" r="24" />
              <path d="M68 192c6-34 34-60 68-60s62 26 68 60" />
            </g>

            <g stroke="white" strokeOpacity="0.2" strokeWidth="1">
              <path d="M22 40h196" />
              <path d="M22 64h196" />
              <path d="M22 88h196" />
              <path d="M22 112h196" />
              <path d="M22 136h196" />
              <path d="M22 160h196" />
              <path d="M22 184h196" />
            </g>

            <g fill="white" fillOpacity="0.45">
              <circle cx="210" cy="48" r="2" />
              <circle cx="210" cy="112" r="2" />
              <circle cx="210" cy="176" r="2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05060A] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_25%_-10%,rgba(34,211,238,0.10),transparent_52%),radial-gradient(circle_at_80%_0%,rgba(129,140,248,0.10),transparent_45%),radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.04),transparent_50%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-noise opacity-[0.18]" />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
            <div className="h-2.5 w-2.5 rounded-full bg-cyan-200/80" />
          </div>
          <div className="text-sm font-semibold tracking-wide">
            Axiom Mentorship
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          <Link className="hover:text-white" href="/#modules">
            Ecosystem
          </Link>
          <Link className="hover:text-white" href="/#how">
            How it works
          </Link>
          <Link className="hover:text-white" href="/#proof">
            Proof
          </Link>
          <Link className="hover:text-white" href="/#faq">
            FAQ
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#apply"
            className="hidden rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/[0.07] hover:text-white md:inline-flex"
          >
            Apply
          </Link>
          <Link
            href="/#apply"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-cyan-300/20 to-cyan-300/[0.06] px-4 py-2 text-sm font-semibold text-cyan-100 ring-1 ring-cyan-200/30 shadow-[0_0_0_1px_rgba(34,211,238,0.12)_inset,0_18px_60px_rgba(0,0,0,0.55)] transition hover:ring-cyan-200/55"
          >
            Start
          </Link>
        </div>
      </header>

      <main>
        <section className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-16 md:pb-24 md:pt-24">
          <div className="grid items-start gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-[0.16em] text-white/70">
                mentorship at scale <span className="text-white/40">/</span>
                building the next generation of leaders
              </p>

              <h1 className="mt-8 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
                High-Bandwidth Mentorship for Great Minds
              </h1>

              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/70 md:text-lg">
                Operator-level guidance, tight feedback loops, and async support.
                Compress years of learning into weeks—turn potential into execution.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/#apply"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-cyan-300/22 to-cyan-300/[0.05] px-6 py-3 text-sm font-semibold text-cyan-100 ring-1 ring-cyan-200/30 shadow-[0_0_0_1px_rgba(34,211,238,0.12)_inset,0_18px_60px_rgba(0,0,0,0.55)] transition hover:ring-cyan-200/55"
                >
                  Apply as a Mentee
                </Link>
                <Link
                  href="/#apply"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/[0.07] hover:text-white"
                >
                  Become a Mentor
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-black/30 p-5 sm:grid-cols-3">
                {metrics.map((m) => (
                  <div key={m.label} className="flex items-baseline justify-between">
                    <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                      {m.label}
                    </div>
                    <div className="text-lg font-semibold text-white/90">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <HeroVisual />
          </div>
        </section>

        <section
          id="modules"
          className="mx-auto w-full max-w-6xl px-6 py-20 md:py-24"
        >
          <div className="flex items-end justify-between gap-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">
                Mentorship Ecosystem Modules
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                Built like an operator stack.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
                Four modules that keep signal high and noise low. Every interaction
                produces artifacts you can reuse.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {modules.map((m) => (
              <div
                key={m.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]"
              >
                <div className="pointer-events-none absolute inset-0 bg-grid opacity-0 transition group-hover:opacity-[0.12]" />
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-black/40 text-cyan-100">
                    <Icon name={m.icon} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {m.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {m.specs.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-medium text-white/60"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="how"
          className="mx-auto w-full max-w-6xl px-6 py-20 md:py-24"
        >
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">
                How It Works
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                Three steps. Tight loops.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">
                Designed for high-agency people. Minimal overhead, maximum clarity.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]"
                >
                  <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                    step {i + 1}
                  </div>
                  <div className="mt-3 text-lg font-semibold tracking-tight">
                    {s.title}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="proof"
          className="mx-auto w-full max-w-6xl px-6 py-20 md:py-24"
        >
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] md:p-10">
            <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">
                  Mentor Proof
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  Mentors who have been in the arena.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">
                  We optimize for credibility: shipped systems, real constraints,
                  measurable outcomes.
                </p>

                <div className="mt-8 space-y-3 text-sm text-white/70">
                  <div className="flex gap-3">
                    <span className="mt-0.5 h-1.5 w-1.5 flex-none rounded-full bg-cyan-200/70" />
                    <span>
                      Artifact-first: review docs, code, decks, and decision logs.
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <span className="mt-0.5 h-1.5 w-1.5 flex-none rounded-full bg-cyan-200/70" />
                    <span>
                      Pragmatic: trade-offs, constraints, and execution paths.
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <span className="mt-0.5 h-1.5 w-1.5 flex-none rounded-full bg-cyan-200/70" />
                    <span>
                      Outcome-driven: define metrics, ship iterations, measure deltas.
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                  from
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {fromList.map((org) => (
                    <div
                      key={org}
                      className="rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm font-medium text-white/70"
                    >
                      {org}
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                      coverage
                    </div>
                    <div className="mt-2 text-lg font-semibold">Product → Research</div>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      PM, engineering, design, leadership, research, and execution
                      systems.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                      bar
                    </div>
                    <div className="mt-2 text-lg font-semibold">Low ego. High rigor.</div>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      Direct feedback, clear trade-offs, and a bias toward shipping.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-20 md:py-24">
          <div className="flex items-end justify-between gap-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">
                Testimonials
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                High signal. Measurable outcomes.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
                This is mentorship designed for collaborative growth—fast feedback,
                clear artifacts, and accountability.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]"
              >
                <p className="text-sm leading-relaxed text-white/75">“{t.quote}”</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="mt-1 text-sm text-white/60">{t.role}</div>
                  <div className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                    outcome
                  </div>
                  <div className="mt-2 text-sm text-white/70">{t.outcome}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="faq"
          className="mx-auto w-full max-w-6xl px-6 py-20 md:py-24"
        >
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">
                FAQ
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                Clear answers. No ceremony.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">
                If you care about execution, you’ll care about the details.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]"
                >
                  <summary className="cursor-pointer list-none select-none text-base font-semibold tracking-tight text-white/90">
                    <div className="flex items-start justify-between gap-6">
                      <span>{f.q}</span>
                      <span className="mt-1 text-white/40 transition group-open:rotate-45 group-open:text-white/70">
                        +
                      </span>
                    </div>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-white/65">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          id="apply"
          className="mx-auto w-full max-w-6xl px-6 pb-24 pt-8 md:pb-28"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-10 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.14]" />
            <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.25] mix-blend-soft-light" />
            <div className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-8 h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />

            <div className="relative grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">
                  Final CTA
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  Ready to run the loop?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 md:text-base">
                  High-bandwidth mentorship for people learning at the edge. Weekly
                  cycles, operator-grade feedback, and a bias toward shipping.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/#apply"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-cyan-300/22 to-cyan-300/[0.05] px-6 py-3 text-sm font-semibold text-cyan-100 ring-1 ring-cyan-200/30 shadow-[0_0_0_1px_rgba(34,211,238,0.12)_inset,0_18px_60px_rgba(0,0,0,0.55)] transition hover:ring-cyan-200/55"
                  >
                    Apply as a Mentee
                  </Link>
                  <Link
                    href="/#apply"
                    className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/[0.07] hover:text-white"
                  >
                    Become a Mentor
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/30 p-7">
                <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                  What you get
                </div>
                <div className="mt-4 space-y-4 text-sm text-white/70">
                  <div className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-cyan-200/70" />
                    <span>Weekly session + async thread for tactical follow-through.</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-cyan-200/70" />
                    <span>Artifact review: docs, code, decks, and strategy memos.</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-cyan-200/70" />
                    <span>Execution plan with metrics. Track deltas, not vibes.</span>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-white/10 bg-black/40 p-5">
                  <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                    admission
                  </div>
                  <div className="mt-2 text-sm text-white/70">
                    Limited seats. We accept based on signal and readiness to execute.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="text-sm font-semibold">Axiom Mentorship</div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
              Turn potential into execution. High-bandwidth mentorship, built for
              collaborative growth.
            </p>
            <div className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-white/45">
              © {new Date().getFullYear()} Axiom
            </div>
          </div>

          <div className="grid gap-3 text-sm text-white/65 sm:grid-cols-2">
            <Link className="hover:text-white" href="/#modules">
              Ecosystem modules
            </Link>
            <Link className="hover:text-white" href="/#how">
              How it works
            </Link>
            <Link className="hover:text-white" href="/#proof">
              Mentor proof
            </Link>
            <Link className="hover:text-white" href="/#faq">
              FAQ
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
