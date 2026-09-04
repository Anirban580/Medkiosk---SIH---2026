import { Link } from "react-router-dom";
import {
  Mic,
  ScanText,
  FileCheck2,
  ShieldCheck,
  ArrowRight,
  Clock,
  Users,
  AlertTriangle,
  CheckCircle2,
  Activity,
  Languages,
  Leaf,
  Fingerprint,
  Lock,
  Volume2,
  Stethoscope,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  {
    icon: Clock,
    value: "2–5 min",
    label: "Average OPD consultation time in India",
  },
  {
    icon: Activity,
    value: "70–80%",
    label: "Of diagnoses are reached through history alone",
  },
  {
    icon: Users,
    value: "4,000–10,000",
    label: "Daily OPD footfall at tertiary government hospitals",
  },
];

const problems = [
  {
    icon: Clock,
    title: "The time is gone before history begins",
    body: "With 2–5 minutes per patient, physicians must elicit history, examine, review records, diagnose, counsel, and prescribe — all at once. History-taking is the first casualty.",
  },
  {
    icon: FileCheck2,
    title: "Records arrive as paper chaos",
    body: "Prior prescriptions, lab reports, and discharge summaries arrive handwritten, in different languages, and out of order — consuming scarce minutes just to sort through.",
  },
  {
    icon: Leaf,
    title: "AYUSH history is even deeper",
    body: "Ashtavidha and Dashavidha Pariksha demand assessment of Prakriti, Vikriti, Agni, Koshtha and more — a framework that's near impossible to capture manually in an OPD slot.",
  },
];

const modules = [
  {
    letter: "A",
    icon: Mic,
    title: "Conversational Multimodal History Engine",
    body: "Patients speak naturally in their preferred language while intelligent follow-ups probe onset, character, radiation, and aggravating factors — the SOCRATES framework — with every question also answerable by tapping.",
    points: [
      "Adaptive questioning that branches on chief complaint",
      "Dual-mode input: voice or touch, every step",
      "AYUSH mode for Dashavidha Pariksha & Ahara-Vihara",
      "Red-flag detection with instant triage alerts",
    ],
  },
  {
    letter: "B",
    icon: ScanText,
    title: "Medical Document Digitization & Intelligence",
    body: "An integrated scan-and-extract pipeline turns prior prescriptions, lab reports, and discharge summaries into structured, chronologically organized clinical data.",
    points: [
      "High-accuracy OCR for handwritten & printed text",
      "Extracts diagnoses, medications, and lab values",
      "Automatic chronological medical timeline",
      "Flags abnormal values & drug interactions",
    ],
  },
  {
    letter: "C",
    icon: FileCheck2,
    title: "Structured History Summary Generator",
    body: "Conversation and documents are synthesized into a single, physician-ready summary that appears on the consultation screen the moment the patient walks in.",
    points: [
      "Standard format: CC → HPI → PMH → Drug/Allergy → ROS",
      "Editable draft — physician always in control",
      "Bilingual output: local-language audio, EN/HI text",
      "Seconds to read instead of minutes to elicit",
    ],
  },
  {
    letter: "D",
    icon: ShieldCheck,
    title: "Consent, Privacy & ABDM Integration",
    body: "A consent-first layer aligned with the DPDP Act 2023 and ABDM, linking every record to the patient's ABHA account and pushing it straight into the hospital HIS/EMR.",
    points: [
      "ABHA-linked authentication & explicit consent",
      "FHIR APIs push structured history to HIS/EMR",
      "Session data cleared immediately after submission",
      "Granular, revocable, audio-explained consent",
    ],
  },
];

const journey = [
  {
    step: "01",
    title: "Identify",
    body: "Patient logs in with ABHA ID or Aadhaar, or registers fresh; selects a language and grants audio-guided consent.",
  },
  {
    step: "02",
    title: "Converse",
    body: "AI conducts an adaptive voice + touch interview — chief complaint, HPI, full history — flagging red flags for priority triage.",
  },
  {
    step: "03",
    title: "Scan",
    body: "Prior prescriptions, lab reports, and discharge summaries are uploaded, digitized, structured, and placed on a timeline.",
  },
  {
    step: "04",
    title: "Summarize & Route",
    body: "A structured history summary is generated, linked to ABHA, and pushed into the hospital's HIS ahead of the visit.",
  },
  {
    step: "05",
    title: "Consult",
    body: "The physician reviews a complete history in seconds, edits or confirms it, and spends the visit on examination and care.",
  },
];

const stack = [
  { icon: Languages, label: "Indian-language ASR", sub: "Bhashini · AI4Bharat" },
  { icon: Sparkles, label: "Clinical Dialogue LLM", sub: "Ontology-constrained" },
  { icon: ScanText, label: "Multilingual OCR", sub: "Handwritten & printed" },
  { icon: Fingerprint, label: "ABDM · FHIR APIs", sub: "ABHA-linked records" },
];

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-teal-200/50 blur-3xl" />
          <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-saffron-200/50 blur-3xl" />
        </div>

        <div className="container grid gap-14 py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-semibold text-teal-800">
              <Sparkles className="h-3.5 w-3.5" />
              AI clinical intake, built for Indian OPDs
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              Give every doctor back the minutes lost to{" "}
              <span className="text-teal-700">history-taking</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              MediKiosk lets patients tell their story before they ever reach
              the consultation room — through natural conversation and
              guided touch, in their own language — and digitizes their
              medical documents, generating a physician-ready history the
              moment they walk in.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link to="/kiosk">
                  Experience the Kiosk
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-7"
              >
                <Link to="/contact">Talk to our team</Link>
              </Button>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-muted-foreground">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:150ms]">
            <div className="animate-float rounded-[2rem] border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between rounded-2xl bg-teal-700 px-4 py-3 text-white">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <Stethoscope className="h-4 w-4" />
                  MediKiosk
                </span>
                <span className="text-xs text-teal-100">English ▾</span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-sm text-secondary-foreground">
                  Tell me what's bothering you today.
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-teal-700 px-4 py-3 text-sm text-white">
                  I've had chest pain since this morning.
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Onset: sudden", "Radiates to arm", "Worse on exertion"].map(
                    (chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800"
                      >
                        {chip}
                      </span>
                    ),
                  )}
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-saffron-200 bg-saffron-50 px-3 py-2.5 text-xs font-semibold text-saffron-800">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  Red flag detected — priority triage alerted
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-3 border-t border-border pt-4">
                <span className="relative grid h-11 w-11 place-items-center rounded-full bg-teal-700 text-white">
                  <span className="absolute inset-0 rounded-full bg-teal-500 animate-pulse-ring" />
                  <Mic className="relative h-5 w-5" />
                </span>
                <span className="text-xs text-muted-foreground">
                  Listening in Hindi…
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="border-t border-border bg-secondary/40 py-20">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
              The bottleneck
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              India's OPDs don't have a doctor shortage problem alone —
              they have a time problem.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {problems.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform overview */}
      <section id="platform" className="py-20">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
              Meet MediKiosk
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              A self-service clinical intake platform, not another check-in
              kiosk.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Self-service transformed banking, airports, and quick-service
              restaurants by moving structured data entry to the user.
              MediKiosk brings that same shift to the clinic — but instead of
              administrative check-in, it performs deep, AI-driven,
              multimodal clinical history acquisition and medical document
              digitization, before the patient ever reaches the consultation
              room.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Usable by a first-time, non-tech-savvy patient with zero training",
                "Works for elderly, rural, and low-literacy patients alike",
                "Integrates with existing HIS/EMR and the ABDM ecosystem",
                "Requires minimal staff assistance to operate",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Mic, label: "Voice + touch history" },
              { icon: ScanText, label: "Document digitization" },
              { icon: FileCheck2, label: "Physician-ready summary" },
              { icon: ShieldCheck, label: "ABDM & DPDP compliant" },
            ].map((f, i) => (
              <div
                key={f.label}
                className={
                  "rounded-2xl border border-border bg-card p-6 shadow-soft" +
                  (i % 2 === 1 ? " sm:translate-y-6" : "")
                }
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-saffron-50 text-saffron-700">
                  <f.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-display font-bold text-foreground">
                  {f.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="border-t border-border bg-secondary/40 py-20">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
              Software & AI stack
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Four integrated modules, one seamless patient journey.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {modules.map((m) => (
              <div
                key={m.letter}
                className="rounded-2xl border border-border bg-card p-7 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-700 font-display font-extrabold text-white">
                    {m.letter}
                  </div>
                  <m.icon className="h-5 w-5 text-teal-700" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {m.body}
                </p>
                <ul className="mt-4 space-y-2">
                  {m.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex gap-2.5 text-sm text-foreground/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AYUSH */}
      <section id="ayush" className="py-20">
        <div className="container">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-teal-800 to-teal-950 px-6 py-14 text-white sm:px-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-teal-100">
                  <Leaf className="h-3.5 w-3.5" />
                  Built for AYUSH OPDs
                </span>
                <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
                  Dashavidha Pariksha, captured in full — without adding a
                  single minute to the OPD queue.
                </h2>
                <p className="mt-4 text-teal-100/90">
                  An extended interview mode captures Prakriti, Vikriti,
                  Agni, Koshtha, and Ahara-Vihara alongside Sara, Samhanana,
                  Pramana, Satmya, Sattva, Ahara Shakti, Vyayama Shakti, and
                  Vaya — the full constitutional assessment classical
                  Ayurvedic care demands.
                </p>
                <Button
                  asChild
                  className="mt-6 rounded-full bg-white text-teal-900 hover:bg-teal-50"
                >
                  <Link to="/ayush">
                    Explore AYUSH mode
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Prakriti",
                  "Vikriti",
                  "Agni",
                  "Koshtha",
                  "Sara",
                  "Samhanana",
                  "Pramana",
                  "Satmya",
                  "Sattva",
                  "Ahara Shakti",
                  "Vyayama Shakti",
                  "Vaya",
                  "Nidana",
                  "Samprapti",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-teal-50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section id="journey" className="border-t border-border bg-secondary/40 py-20">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
              End-to-end patient journey
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              From the waiting room to the consultation, in five steps.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-5">
            {journey.map((j, i) => (
              <div key={j.step} className="relative">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <span className="font-display text-3xl font-extrabold text-teal-700/30">
                    {j.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                    {j.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {j.body}
                  </p>
                </div>
                {i < journey.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-teal-300 lg:block" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="rounded-full px-7">
              <Link to="/kiosk">
                Walk through the kiosk demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="py-20">
        <div className="container">
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-teal-700">
            Powered by
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-soft"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">
                    {s.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-t border-border bg-secondary/40 py-20">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
              Consent-first, always
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Every record is protected, consented, and controlled by the
              patient.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Built to comply with the Digital Personal Data Protection Act
              2023 and the ABDM consent framework, MediKiosk treats sensitive
              health data with the security it demands — while remaining
              simple enough for a first-time, low-literacy patient to
              understand and control.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Fingerprint, title: "ABHA authentication", body: "Patients authenticate with their ABHA ID before any data capture begins." },
              { icon: Volume2, title: "Audio-guided consent", body: "Consent is explained aloud in the patient's language, not buried in fine print." },
              { icon: Lock, title: "Secure processing", body: "Voice and document AI run within a secure, access-controlled environment." },
              { icon: ShieldCheck, title: "Session data cleared", body: "Temporary session data is wiped immediately after submission to HIS." },
            ].map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border border-border bg-card p-5 shadow-soft"
              >
                <t.icon className="h-5 w-5 text-teal-700" />
                <p className="mt-3 text-sm font-bold text-foreground">
                  {t.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {t.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container">
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50 to-saffron-50 px-6 py-16 text-center sm:px-12">
            <h2 className="max-w-2xl font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Ready to give consultation time back to your physicians?
            </h2>
            <p className="max-w-xl text-muted-foreground">
              See how MediKiosk turns a crowded waiting room into a
              structured, physician-ready head start on every consultation.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link to="/contact">
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-teal-300 bg-white px-7"
              >
                <Link to="/kiosk">Try the Kiosk</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
