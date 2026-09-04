import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Mic,
  Languages,
  Fingerprint,
  ShieldCheck,
  Volume2,
  ScanText,
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const languages = ["English", "हिंदी", "বাংলা", "தமிழ்", "मराठी", "తెలుగు"];

const complaints = [
  "Fever",
  "Cough",
  "Chest Pain",
  "Stomach Pain",
  "Headache",
  "Other",
];

const followups: Record<string, string[]> = {
  Fever: ["High grade", "With chills", "Since 3 days", "Body ache"],
  Cough: ["Dry cough", "With phlegm", "Since 1 week", "Worse at night"],
  "Chest Pain": [
    "Sudden onset",
    "Radiates to left arm",
    "Worse on exertion",
    "Breathlessness",
    "Relieved by rest",
  ],
  "Stomach Pain": ["Upper abdomen", "After meals", "With vomiting", "Since 2 days"],
  Headache: ["One-sided", "Throbbing", "With nausea", "Since morning"],
  Other: ["Will describe by voice"],
};

const sampleDocuments = [
  {
    name: "Prescription_12Jan.jpg",
    type: "Prescription",
    fields: { Diagnosis: "Type 2 Diabetes Mellitus", Medication: "Metformin 500mg BD" },
    flagged: false,
  },
  {
    name: "LabReport_HbA1c.pdf",
    type: "Lab Report",
    fields: { Test: "HbA1c", Value: "7.8%", Range: "4.0–5.6%" },
    flagged: true,
  },
  {
    name: "DischargeSummary_2022.pdf",
    type: "Discharge Summary",
    fields: { Procedure: "Appendectomy", Year: "2022" },
    flagged: false,
  },
];

const steps = [
  { title: "Identify", icon: Fingerprint },
  { title: "Converse", icon: Mic },
  { title: "Scan", icon: ScanText },
  { title: "Summary", icon: FileText },
];

export default function KioskDemo() {
  const [step, setStep] = useState(0);
  const [language, setLanguage] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [complaint, setComplaint] = useState<string | null>(null);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [docIndex, setDocIndex] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const redFlag =
    complaint === "Chest Pain" && selectedChips.includes("Breathlessness");

  const toggleChip = (chip: string) => {
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip],
    );
  };

  const listenForAnswer = () => {
    if (!complaint || isListening) return;
    const options = followups[complaint] ?? [];
    const remaining = options.filter((o) => !selectedChips.includes(o));
    if (remaining.length === 0) return;
    setIsListening(true);
    timeoutRef.current = setTimeout(() => {
      setSelectedChips((prev) => [...prev, remaining[0]]);
      setIsListening(false);
    }, 1200);
  };

  const canContinue = [
    !!language,
    consent,
    !!complaint && selectedChips.length > 0,
    true,
  ];

  const goNext = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-semibold text-teal-800">
          <Stethoscope className="h-3.5 w-3.5" />
          Interactive walkthrough
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
          See the patient journey, step by step.
        </h1>
        <p className="mt-3 text-muted-foreground">
          This is a guided simulation of the MediKiosk patient flow — tap
          through it the way a patient would at the kiosk.
        </p>
      </div>

      {/* Stepper */}
      <div className="mx-auto mt-10 flex max-w-2xl items-center justify-between">
        {steps.map((s, i) => (
          <div key={s.title} className="flex flex-1 items-center">
            <button
              onClick={() => i <= step && setStep(i)}
              disabled={i > step}
              className={cn(
                "grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 text-sm font-bold transition-colors",
                i === step &&
                  "border-teal-700 bg-teal-700 text-white",
                i < step &&
                  "border-teal-600 bg-teal-50 text-teal-700 cursor-pointer",
                i > step && "border-border text-muted-foreground",
              )}
            >
              {i < step ? <CheckCircle2 className="h-5 w-5" /> : <s.icon className="h-5 w-5" />}
            </button>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "mx-2 h-0.5 flex-1 rounded-full",
                  i < step ? "bg-teal-600" : "bg-border",
                )}
              />
            )}
          </div>
        ))}
      </div>
      <div className="mx-auto mt-2 flex max-w-2xl justify-between text-xs font-medium text-muted-foreground">
        {steps.map((s) => (
          <span key={s.title} className="w-11 text-center">
            {s.title}
          </span>
        ))}
      </div>

      {/* Panel */}
      <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
        {step === 0 && (
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              Choose your language
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {languages.map((l) => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    language === l
                      ? "border-teal-700 bg-teal-700 text-white"
                      : "border-border bg-background hover:border-teal-300",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>

            <h2 className="mt-8 font-display text-xl font-bold text-foreground">
              Identify yourself
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-4 py-3 text-sm">
                <Fingerprint className="h-4 w-4 text-teal-700" />
                ABHA ID: 91-4471-XXXX-2201 (scanned)
              </span>
            </div>

            <button
              onClick={() => setConsent((v) => !v)}
              className="mt-6 flex w-full items-start gap-3 rounded-xl border border-border bg-secondary/60 p-4 text-left"
            >
              <span
                className={cn(
                  "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2",
                  consent ? "border-teal-700 bg-teal-700 text-white" : "border-border",
                )}
              >
                {consent && <CheckCircle2 className="h-3.5 w-3.5" />}
              </span>
              <span className="text-sm text-foreground/90">
                I consent to MediKiosk capturing my history and documents and
                sharing them with my care team and ABHA record.
                <span className="mt-1 flex items-center gap-1.5 text-xs text-teal-700">
                  <Volume2 className="h-3.5 w-3.5" />
                  Play audio explanation
                </span>
              </span>
            </button>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              What brings you in today?
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {complaints.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setComplaint(c);
                    setSelectedChips([]);
                  }}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    complaint === c
                      ? "border-teal-700 bg-teal-700 text-white"
                      : "border-border bg-background hover:border-teal-300",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>

            {complaint && (
              <div className="mt-8">
                <p className="text-sm font-semibold text-foreground">
                  Tell me more — tap what applies, or use voice.
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {(followups[complaint] ?? []).map((chip) => (
                    <button
                      key={chip}
                      onClick={() => toggleChip(chip)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                        selectedChips.includes(chip)
                          ? "border-teal-600 bg-teal-50 text-teal-800"
                          : "border-border bg-background hover:border-teal-300",
                      )}
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    onClick={listenForAnswer}
                    className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-teal-700 text-white"
                  >
                    {isListening && (
                      <span className="absolute inset-0 rounded-full bg-teal-500 animate-pulse-ring" />
                    )}
                    <Mic className="relative h-5 w-5" />
                  </button>
                  <span className="text-sm text-muted-foreground">
                    {isListening
                      ? "Listening…"
                      : "Tap the mic to answer by voice instead"}
                  </span>
                </div>

                {redFlag && (
                  <div className="mt-6 flex items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive">
                    <AlertTriangle className="h-5 w-5 shrink-0" />
                    Red flag detected — chest pain with breathlessness.
                    Priority triage staff have been alerted.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              Add your prior medical documents
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Prescriptions, lab reports, and discharge summaries are scanned
              and structured automatically.
            </p>

            <button
              onClick={() =>
                setDocIndex((i) => Math.min(i + 1, sampleDocuments.length))
              }
              disabled={docIndex >= sampleDocuments.length}
              className="mt-5 flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-teal-300 bg-teal-50/40 px-6 py-8 text-center transition-colors hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Upload className="h-6 w-6 text-teal-700" />
              <span className="text-sm font-semibold text-teal-800">
                {docIndex >= sampleDocuments.length
                  ? "All sample documents added"
                  : "Tap to scan a sample document"}
              </span>
            </button>

            <div className="mt-5 space-y-3">
              {sampleDocuments.slice(0, docIndex).map((doc) => (
                <div
                  key={doc.name}
                  className="rounded-xl border border-border bg-secondary/50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <FileText className="h-4 w-4 text-teal-700" />
                      {doc.name}
                    </span>
                    <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-medium text-teal-800">
                      {doc.type}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {Object.entries(doc.fields).map(([k, v]) => (
                      <span
                        key={k}
                        className={cn(
                          "rounded-full border px-3 py-1 text-xs font-medium",
                          doc.flagged
                            ? "border-saffron-300 bg-saffron-50 text-saffron-800"
                            : "border-border bg-background text-foreground/80",
                        )}
                      >
                        {k}: {v}
                      </span>
                    ))}
                    {doc.flagged && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">
                        <AlertTriangle className="h-3 w-3" />
                        Above reference range
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-800">
              <ShieldCheck className="h-4 w-4" />
              Linked to ABHA and pushed to hospital HIS
            </div>

            <h2 className="mt-6 font-display text-xl font-bold text-foreground">
              Physician-ready summary
            </h2>
            <dl className="mt-4 divide-y divide-border rounded-xl border border-border">
              {[
                ["Chief Complaint", complaint ?? "—"],
                [
                  "History of Present Illness",
                  selectedChips.length ? selectedChips.join(", ") : "—",
                ],
                [
                  "Prior Documents",
                  docIndex > 0
                    ? sampleDocuments.slice(0, docIndex).map((d) => d.type).join(", ")
                    : "None uploaded",
                ],
                ["Language", language ?? "—"],
                [
                  "Triage Status",
                  redFlag ? "Priority — red flag raised" : "Routine queue",
                ],
              ].map(([label, value]) => (
                <div key={label as string} className="grid grid-cols-3 gap-4 px-4 py-3 text-sm">
                  <dt className="font-medium text-muted-foreground">{label}</dt>
                  <dd className="col-span-2 text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">
              This draft is editable by the treating physician before it is
              saved to the patient record — MediKiosk never finalizes a
              diagnosis on its own.
            </p>
          </div>
        )}

        <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
          <Button
            variant="ghost"
            onClick={goBack}
            disabled={step === 0}
            className="rounded-full"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button
              onClick={goNext}
              disabled={!canContinue[step]}
              className="rounded-full px-6"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button asChild className="rounded-full px-6">
              <Link to="/">
                Finish demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
