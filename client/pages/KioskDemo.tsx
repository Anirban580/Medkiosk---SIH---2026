import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Mic,
  Fingerprint,
  ShieldCheck,
  Volume2,
  ScanText,
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Stethoscope,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const languages = [
  "English",
  "हिंदी",
  "বাংলা",
  "தமிழ்",
  "मराठी",
  "తెలుగు",
];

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
  "Stomach Pain": [
    "Upper abdomen",
    "After meals",
    "With vomiting",
    "Since 2 days",
  ],
  Headache: [
    "One-sided",
    "Throbbing",
    "With nausea",
    "Since morning",
  ],
  Other: ["Will describe by voice"],
};

const steps = [
  { title: "Identify", icon: Fingerprint },
  { title: "Converse", icon: Mic },
  { title: "Scan", icon: ScanText },
  { title: "Summary", icon: FileText },
];

type UploadedDocument = {
  file: File;
  extractedText: string;
};

export default function KioskDemo() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);

  const [language, setLanguage] = useState<string | null>(null);
  const [abhaId, setAbhaId] = useState("");
  const [consent, setConsent] = useState(false);

  const [complaint, setComplaint] = useState<string | null>(null);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);

  const [isListening, setIsListening] = useState(false);

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const [uploadedDocuments, setUploadedDocuments] = useState<
    UploadedDocument[]
  >([]);

  const [uploadingDocuments, setUploadingDocuments] = useState(false);

  const [aiSummary, setAiSummary] = useState("");
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [savingResponse, setSavingResponse] = useState(false);

  const redFlag =
    complaint === "Chest Pain" &&
    selectedChips.includes("Breathlessness");

  const toggleChip = async (chip: string) => {
    const alreadySelected = selectedChips.includes(chip);

    setSelectedChips((prev) =>
      alreadySelected
        ? prev.filter((c) => c !== chip)
        : [...prev, chip],
    );

    if (sessionId) {
      try {
        await fetch(`/api/patients/kiosk/${sessionId}/response`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: `Please tell me more about your ${
              complaint?.toLowerCase() || "condition"
            }.`,
            responseText: chip,
            responseSource: "touch",
          }),
        });
      } catch (error) {
        console.error("Chip response save error:", error);
      }
    }
  };

  /* START KIOSK SESSION */
  const startKioskSession = async () => {
    if (!language) {
      setError("Please select a language.");
      return false;
    }

    if (!abhaId.trim()) {
      setError("Please enter your ABHA ID.");
      return false;
    }

    if (!consent) {
      setError("Please provide consent before continuing.");
      return false;
    }

    setError("");

    try {
      const response = await fetch("/api/patients/kiosk/start", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          abhaId: abhaId.trim(),
          language,
          consent,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.message || "Unable to start patient session.");
        return false;
      }

      setSessionId(data.sessionId);
      return true;
    } catch (error) {
      console.error("Kiosk session error:", error);

      setError(
        "Unable to connect to the MediKiosk server. Please try again.",
      );

      return false;
    }
  };

  /* SAVE COMPLAINT */
  const saveComplaint = async (selectedComplaint: string) => {
    if (!sessionId) return;

    try {
      await fetch(`/api/patients/kiosk/${sessionId}/response`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: "What brings you in today?",
          responseText: selectedComplaint,
          responseSource: "touch",
        }),
      });
    } catch (error) {
      console.error("Complaint save error:", error);
    }
  };

  const selectComplaint = async (selectedComplaint: string) => {
    setComplaint(selectedComplaint);
    setSelectedChips([]);
    await saveComplaint(selectedComplaint);
  };

  /* VOICE INPUT */
  const listenForAnswer = () => {
    if (!complaint || isListening) return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Voice input is not supported in this browser. Please use Chrome.",
      );
      return;
    }

    setError("");
    setIsListening(true);

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    const languageMap: Record<string, string> = {
      English: "en-IN",
      "हिंदी": "hi-IN",
      "বাংলা": "bn-IN",
      "தமிழ்": "ta-IN",
      "मराठी": "mr-IN",
      "తెలుగు": "te-IN",
    };

    recognition.lang =
      languageMap[language || "English"] || "en-IN";

    recognition.onresult = async (event: any) => {
      const transcript =
        event.results?.[0]?.[0]?.transcript?.trim() || "";

      if (!transcript) {
        setIsListening(false);
        return;
      }

      setSelectedChips((prev) => {
        if (prev.includes(transcript)) return prev;
        return [...prev, transcript];
      });

      if (sessionId) {
        try {
          await fetch(
            `/api/patients/kiosk/${sessionId}/response`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                question: `Please tell me more about your ${
                  complaint?.toLowerCase() || "condition"
                }.`,
                responseText: transcript,
                responseSource: "voice",
              }),
            },
          );
        } catch (error) {
          console.error("Voice response save error:", error);
        }
      }

      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event);

      setIsListening(false);

      setError(
        "We could not capture your voice. Please try again.",
      );
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  /* DOCUMENT UPLOAD + OCR */
  const handleDocumentSelect = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(event.target.files || []);

    if (files.length === 0) return;

    if (!sessionId) {
      setError(
        "Patient session is not ready. Please go back and start again.",
      );
      return;
    }

    setError("");
    setUploadingDocuments(true);

    try {
      for (const file of files) {
        const fileData = await new Promise<string>(
          (resolve, reject) => {
            const reader = new FileReader();

            reader.onload = () => {
              if (typeof reader.result === "string") {
                resolve(reader.result);
              } else {
                reject(new Error("Unable to read file."));
              }
            };

            reader.onerror = () =>
              reject(new Error("Unable to read file."));

            reader.readAsDataURL(file);
          },
        );

        const response = await fetch(
          `/api/patients/kiosk/${sessionId}/document`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              fileName: file.name,
              mimeType: file.type,
              fileData,
            }),
          },
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Document upload failed.",
          );
        }

        const extractedText =
          typeof data.extractedText === "string"
            ? data.extractedText.trim()
            : "";

        setUploadedDocuments((prev) => [
          ...prev,
          {
            file,
            extractedText,
          },
        ]);
      }
    } catch (error) {
      console.error("Document upload/OCR error:", error);

      setError(
        "The document could not be processed. Please try again.",
      );
    } finally {
      setUploadingDocuments(false);
      event.target.value = "";
    }
  };

  /* GENERATE GEMINI SUMMARY */
  const generateAISummary = async () => {
    if (!sessionId) return false;

    setGeneratingSummary(true);
    setError("");

    try {
      const response = await fetch("/api/ai/summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          complaint,

          responses: selectedChips.map((responseText) => ({
            question: `Patient information about ${
              complaint || "condition"
            }`,
            responseText,
            responseSource: "touch_or_voice",
          })),

          documents: uploadedDocuments.map(
            ({ file, extractedText }) => ({
              original_name: file.name,
              document_type: file.type,
              extracted_text: extractedText || null,
            }),
          ),

          language,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "AI summary generation failed.",
        );
      }

      setAiSummary(
        data.summary || "No AI summary was generated.",
      );

      return true;
    } catch (error) {
      console.error("Gemini summary error:", error);

      setError(
        "Gemini could not generate the summary. Please try again.",
      );

      return false;
    } finally {
      setGeneratingSummary(false);
    }
  };

  /* SAVE FINAL RESPONSE */
  const completeResponse = async () => {
    if (!sessionId) {
      setError("Patient session was not created.");
      return false;
    }

    setSavingResponse(true);
    setError("");

    const fallbackSummary = [
      `Chief Complaint: ${complaint || "Not provided"}`,

      `History: ${
        selectedChips.length
          ? selectedChips.join(", ")
          : "Not provided"
      }`,

      `Documents uploaded: ${
        uploadedDocuments.length
          ? uploadedDocuments
              .map(({ file }) => file.name)
              .join(", ")
          : "None"
      }`,

      `Language: ${language || "Not provided"}`,

      `Triage Status: ${
        redFlag
          ? "Priority review required"
          : "Routine queue"
      }`,
    ].join("\n");

    try {
      const response = await fetch(
        `/api/patients/kiosk/${sessionId}/complete`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            summaryText: aiSummary || fallbackSummary,
            aiGenerated: !!aiSummary,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(
          data.message ||
            "Unable to save the patient response.",
        );

        return false;
      }

      return true;
    } catch (error) {
      console.error("Complete response error:", error);

      setError(
        "Unable to save the patient response. Please try again.",
      );

      return false;
    } finally {
      setSavingResponse(false);
    }
  };

  const canContinue = [
    !!language && !!abhaId.trim() && consent,
    !!complaint && selectedChips.length > 0,
    !uploadingDocuments,
    true,
  ];

  const goNext = async () => {
    setError("");

    if (step === 0) {
      const started = await startKioskSession();

      if (!started) return;
    }

    if (step === 2) {
      const generated = await generateAISummary();

      if (!generated) return;
    }

    if (step < steps.length - 1) {
      setStep((s) => s + 1);
    }
  };

  const goBack = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleFinish = async () => {
    const saved = await completeResponse();

    if (saved) {
      navigate("/");
    }
  };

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
          This is a guided simulation of the MediKiosk patient flow —
          tap through it the way a patient would at the kiosk.
        </p>
      </div>

      {/* STEP INDICATOR */}
      <div className="mx-auto mt-10 flex max-w-2xl items-center justify-between">
        {steps.map((s, i) => (
          <div
            key={s.title}
            className="flex flex-1 items-center"
          >
            <button
              onClick={() => i <= step && setStep(i)}
              disabled={i > step}
              className={cn(
                "grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 text-sm font-bold transition-colors",

                i === step &&
                  "border-teal-700 bg-teal-700 text-white",

                i < step &&
                  "cursor-pointer border-teal-600 bg-teal-50 text-teal-700",

                i > step &&
                  "border-border text-muted-foreground",
              )}
            >
              {i < step ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <s.icon className="h-5 w-5" />
              )}
            </button>

            {i < steps.length - 1 && (
              <div
                className={cn(
                  "mx-2 h-0.5 flex-1 rounded-full",

                  i < step
                    ? "bg-teal-600"
                    : "bg-border",
                )}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mx-auto mt-2 flex max-w-2xl justify-between text-xs font-medium text-muted-foreground">
        {steps.map((s) => (
          <span
            key={s.title}
            className="w-11 text-center"
          >
            {s.title}
          </span>
        ))}
      </div>

      {/* MAIN PANEL */}
      <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">

        {/* STEP 0 */}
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

            <div className="mt-4">
              <label className="mb-2 block text-sm font-medium text-foreground">
                ABHA ID
              </label>

              <div className="relative">
                <Fingerprint
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-700"
                  size={20}
                />

                <input
                  type="text"
                  value={abhaId}
                  onChange={(e) => setAbhaId(e.target.value)}
                  placeholder="Enter your ABHA ID"
                  className="w-full rounded-xl border border-border bg-background py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <p className="mt-2 text-xs text-muted-foreground">
                Demo mode: enter a sample ABHA ID. QR scanning can
                be added as a future enhancement.
              </p>
            </div>

            <button
              onClick={() => setConsent((v) => !v)}
              className="mt-6 flex w-full items-start gap-3 rounded-xl border border-border bg-secondary/60 p-4 text-left"
            >
              <span
                className={cn(
                  "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2",

                  consent
                    ? "border-teal-700 bg-teal-700 text-white"
                    : "border-border",
                )}
              >
                {consent && (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
              </span>

              <span className="text-sm text-foreground/90">
                I consent to MediKiosk capturing my history and
                documents and sharing them with my care team.

                <span className="mt-1 flex items-center gap-1.5 text-xs text-teal-700">
                  <Volume2 className="h-3.5 w-3.5" />
                  Play audio explanation
                </span>
              </span>
            </button>
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              What brings you in today?
            </h2>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {complaints.map((c) => (
                <button
                  key={c}
                  onClick={() => selectComplaint(c)}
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
                      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-teal-500" />
                    )}

                    <Mic className="relative h-5 w-5" />
                  </button>

                  <span className="text-sm text-muted-foreground">
                    {isListening
                      ? "Listening…"
                      : "Tap the mic to answer by voice"}
                  </span>
                </div>

                {redFlag && (
                  <div className="mt-6 flex items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive">
                    <AlertTriangle className="h-5 w-5 shrink-0" />
                    Red flag detected — priority clinician review
                    is recommended.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              Add your prior medical documents
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Upload prescriptions, lab reports, discharge summaries,
              or other relevant documents.
            </p>

            <label className="mt-5 flex w-full cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-teal-300 bg-teal-50/40 px-6 py-8 text-center transition-colors hover:bg-teal-50">
              <Upload className="h-6 w-6 text-teal-700" />

              <span className="text-sm font-semibold text-teal-800">
                {uploadingDocuments
                  ? "Uploading and reading..."
                  : "Upload a document"}
              </span>

              <span className="text-xs text-muted-foreground">
                JPG, PNG or PDF
              </span>

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                multiple
                className="hidden"
                onChange={handleDocumentSelect}
                disabled={uploadingDocuments}
              />
            </label>

            {uploadedDocuments.length > 0 && (
              <div className="mt-5 space-y-3">
                {uploadedDocuments.map(
                  ({ file, extractedText }, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="rounded-xl border border-border bg-secondary/50 p-4"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-teal-700" />

                        <span className="text-sm font-semibold text-foreground">
                          {file.name}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>

                      {extractedText ? (
                        <>
                          <p className="mt-2 text-xs font-semibold text-teal-700">
                            ✓ OCR text extracted
                          </p>

                          <div className="mt-2 max-h-32 overflow-auto rounded-lg bg-background p-3 text-xs leading-5 text-foreground">
                            {extractedText}
                          </div>
                        </>
                      ) : (
                        <p className="mt-2 text-xs text-amber-700">
                          No readable text was extracted from this
                          document.
                        </p>
                      )}
                    </div>
                  ),
                )}
              </div>
            )}

            <div className="mt-5 rounded-xl border border-teal-200 bg-teal-50 p-4">
              <p className="text-sm text-teal-900">
                Image documents are processed with OCR. The extracted
                text is then provided to Gemini when preparing the
                pre-consultation summary.
              </p>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div>
            <div className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-800">
              <ShieldCheck className="h-4 w-4" />
              Patient response prepared for the care team
            </div>

            <h2 className="mt-6 flex items-center gap-2 font-display text-xl font-bold text-foreground">
              <Sparkles className="h-5 w-5 text-teal-700" />
              AI-generated pre-consultation summary
            </h2>

            {generatingSummary ? (
              <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-5">
                <p className="text-sm font-medium text-teal-800">
                  Gemini is preparing the patient's history summary…
                </p>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-teal-100">
                  <div className="h-full w-1/2 animate-pulse rounded-full bg-teal-600" />
                </div>
              </div>
            ) : (
              <div className="mt-4 whitespace-pre-wrap rounded-xl border border-border bg-background p-5 text-sm leading-6 text-foreground">
                {aiSummary || "No AI summary available."}
              </div>
            )}

            <h3 className="mt-7 font-display text-lg font-bold text-foreground">
              Patient details
            </h3>

            <dl className="mt-3 divide-y divide-border rounded-xl border border-border">
              {[
                ["ABHA ID", abhaId || "—"],

                ["Chief Complaint", complaint || "—"],

                [
                  "History",
                  selectedChips.length
                    ? selectedChips.join(", ")
                    : "—",
                ],

                [
                  "Prior Documents",
                  uploadedDocuments.length
                    ? uploadedDocuments
                        .map(({ file }) => file.name)
                        .join(", ")
                    : "None uploaded",
                ],

                ["Language", language || "—"],

                [
                  "Triage Status",
                  redFlag
                    ? "Priority review required"
                    : "Routine queue",
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-3 gap-4 px-4 py-3 text-sm"
                >
                  <dt className="font-medium text-muted-foreground">
                    {label}
                  </dt>

                  <dd className="col-span-2 text-foreground">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-xs text-muted-foreground">
              AI-generated draft for clinician review. MediKiosk
              does not independently diagnose the patient.
            </p>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* NAVIGATION */}
        <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
          <Button
            variant="ghost"
            onClick={goBack}
            disabled={
              step === 0 ||
              generatingSummary ||
              savingResponse
            }
            className="rounded-full"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          {step < steps.length - 1 ? (
            <Button
              onClick={goNext}
              disabled={
                !canContinue[step] ||
                generatingSummary
              }
              className="rounded-full px-6"
            >
              {step === 2 && generatingSummary
                ? "Generating..."
                : "Continue"}

              {!generatingSummary && (
                <ArrowRight className="h-4 w-4" />
              )}
            </Button>
          ) : (
            <Button
              onClick={handleFinish}
              disabled={
                savingResponse ||
                generatingSummary
              }
              className="rounded-full px-6"
            >
              {savingResponse
                ? "Saving..."
                : "Finish response"}

              {!savingResponse && (
                <ArrowRight className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
