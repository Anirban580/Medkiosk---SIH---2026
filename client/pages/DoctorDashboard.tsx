import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type PatientSession = {
  id: number;
  session_id: string;
  abha_id: string;
  language: string;
  consent: number;
  complaint: string | null;
  status: string;
  created_at: string;
  completed_at: string | null;
  summary_text: string | null;
  ai_generated: number;
};

type PatientResponse = {
  id: number;
  question: string;
  response_text: string;
  response_source: string;
  created_at: string;
};

type PatientDocument = {
  id: number;
  original_name: string;
  stored_name: string | null;
  mime_type: string | null;
  document_type: string | null;
  extracted_text: string | null;
  created_at: string;
};

const DoctorDashboard = () => {
  const navigate = useNavigate();

  const [patients, setPatients] = useState<PatientSession[]>([]);
  const [selectedPatient, setSelectedPatient] =
    useState<PatientSession | null>(null);

  const [responses, setResponses] = useState<PatientResponse[]>([]);
  const [documents, setDocuments] = useState<PatientDocument[]>([]);
  const [summary, setSummary] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/patients/kiosk");
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load patients");
      }

      setPatients(data.patients || []);
    } catch (err) {
      console.error(err);
      setError("Could not load patient history.");
    } finally {
      setLoading(false);
    }
  };

  const viewFullHistory = async (patient: PatientSession) => {
    try {
      setHistoryLoading(true);
      setError("");

      const response = await fetch(
        `/api/patients/kiosk/${patient.session_id}`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to load patient history"
        );
      }

      setSelectedPatient(patient);
      setResponses(data.responses || []);
      setDocuments(data.documents || []);
      setSummary(
        data.summary?.summary_text ||
          patient.summary_text ||
          null
      );

      setTimeout(() => {
        document
          .getElementById("full-history")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      console.error(err);
      setError("Could not load the full patient history.");
    } finally {
      setHistoryLoading(false);
    }
  };

  const closeHistory = () => {
    setSelectedPatient(null);
    setResponses([]);
    setDocuments([]);
    setSummary(null);
  };

  const completedPatients = patients.filter(
    (patient) => patient.status === "completed"
  ).length;

  const pendingPatients = patients.filter(
    (patient) => patient.status !== "completed"
  ).length;

  return (
    <div className="min-h-screen px-6 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm text-muted-foreground">
            MediKiosk
          </p>

          <h1 className="text-3xl font-bold mt-1">
            Doctor Dashboard
          </h1>

          <p className="text-muted-foreground mt-2">
            Review patient history before consultation.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">

          <div className="rounded-2xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Patient Sessions
            </p>

            <p className="text-3xl font-bold mt-2">
              {loading ? "..." : patients.length}
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Histories Collected
            </p>

            <p className="text-3xl font-bold mt-2">
              {loading ? "..." : completedPatients}
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Pending Reviews
            </p>

            <p className="text-3xl font-bold mt-2">
              {loading ? "..." : pendingPatients}
            </p>
          </div>

        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Patient List */}
        <div className="rounded-2xl border bg-card p-6">

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-semibold">
              Recent Patient History
            </h2>

            <button
              onClick={fetchPatients}
              className="text-sm text-primary hover:underline"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="rounded-xl bg-muted p-6 text-center">
              Loading patient history...
            </div>
          ) : patients.length === 0 ? (
            <div className="rounded-xl bg-muted p-6 text-center">
              <p className="font-medium">
                No patient responses yet.
              </p>

              <p className="text-sm text-muted-foreground mt-1">
                Complete a patient kiosk session to see it here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">

              {patients.map((patient) => (
                <div
                  key={patient.session_id}
                  className="rounded-xl bg-muted p-5"
                >

                  <div className="flex justify-between items-start mb-4">

                    <div>
                      <p className="font-semibold">
                        Patient Session
                      </p>

                      <p className="text-sm text-muted-foreground">
                        ABHA ID: {patient.abha_id}
                      </p>
                    </div>

                    <span className="text-xs rounded-full bg-background px-3 py-1">
                      {patient.status === "completed"
                        ? "Completed"
                        : "In Progress"}
                    </span>

                  </div>

                  <div className="grid md:grid-cols-2 gap-3 text-sm">

                    <p>
                      <strong>Language:</strong>{" "}
                      {patient.language}
                    </p>

                    <p>
                      <strong>Complaint:</strong>{" "}
                      {patient.complaint ||
                        "Not recorded yet"}
                    </p>

                    <p>
                      <strong>Session ID:</strong>{" "}
                      {patient.session_id}
                    </p>

                    <p>
                      <strong>Submitted:</strong>{" "}
                      {new Date(
                        patient.created_at
                      ).toLocaleString()}
                    </p>

                  </div>

                  {patient.summary_text && (
                    <div className="mt-4 rounded-lg bg-background p-4">
                      <p className="text-sm font-semibold mb-2">
                        Clinical Summary
                      </p>

                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {patient.summary_text}
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => viewFullHistory(patient)}
                    disabled={historyLoading}
                    className="mt-5 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 disabled:opacity-50"
                  >
                    {historyLoading
                      ? "Loading..."
                      : "View Full History"}
                  </button>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* Full Patient History */}
        {selectedPatient && (
          <div
            id="full-history"
            className="mt-8 rounded-2xl border bg-card p-6"
          >

            <div className="flex justify-between items-start mb-6">

              <div>
                <p className="text-sm text-muted-foreground">
                  Complete Patient Record
                </p>

                <h2 className="text-2xl font-bold mt-1">
                  Patient History
                </h2>
              </div>

              <button
                onClick={closeHistory}
                className="text-sm text-muted-foreground hover:text-primary"
              >
                Close
              </button>

            </div>

            {/* Patient Information */}
            <div className="rounded-xl bg-muted p-5 mb-6">

              <h3 className="font-semibold mb-4">
                Patient Information
              </h3>

              <div className="grid md:grid-cols-2 gap-3 text-sm">

                <p>
                  <strong>ABHA ID:</strong>{" "}
                  {selectedPatient.abha_id}
                </p>

                <p>
                  <strong>Language:</strong>{" "}
                  {selectedPatient.language}
                </p>

                <p>
                  <strong>Complaint:</strong>{" "}
                  {selectedPatient.complaint ||
                    "Not recorded"}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {selectedPatient.status}
                </p>

              </div>

            </div>

            {/* Clinical Summary */}
            <div className="rounded-xl border p-5 mb-6">

              <h3 className="font-semibold mb-3">
                Clinical Summary
              </h3>

              {summary ? (
                <p className="text-sm whitespace-pre-line text-muted-foreground">
                  {summary}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  AI summary has not been generated yet.
                </p>
              )}

            </div>

            {/* Patient Responses */}
            <div className="rounded-xl border p-5 mb-6">

              <h3 className="font-semibold mb-4">
                Patient Responses
              </h3>

              {responses.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No responses recorded.
                </p>
              ) : (
                <div className="space-y-4">

                  {responses.map((response) => (
                    <div
                      key={response.id}
                      className="rounded-lg bg-muted p-4"
                    >

                      <p className="text-sm font-medium">
                        {response.question}
                      </p>

                      <p className="mt-2 text-sm text-muted-foreground">
                        {response.response_text}
                      </p>

                      <p className="mt-2 text-xs text-muted-foreground">
                        Source: {response.response_source}
                      </p>

                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* Medical Documents */}
            <div className="rounded-xl border p-5">

              <h3 className="font-semibold mb-4">
                Medical Documents
              </h3>

              {documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No documents stored in the backend yet.
                </p>
              ) : (
                <div className="space-y-3">

                  {documents.map((document) => (
                    <div
                      key={document.id}
                      className="rounded-lg bg-muted p-4"
                    >

                      <p className="font-medium text-sm">
                        {document.original_name}
                      </p>

                      <p className="text-xs text-muted-foreground mt-1">
                        {document.document_type ||
                          "Medical document"}
                      </p>

                      {document.stored_name ? (
                        <a
                          href={`/uploads/${encodeURIComponent(
                            document.stored_name
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block mt-3 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm hover:opacity-90"
                        >
                          Open Document
                        </a>
                      ) : (
                        <p className="mt-2 text-xs text-muted-foreground">
                          File is not available.
                        </p>
                      )}

                      {document.extracted_text && (
                        <div className="mt-4 rounded-lg bg-background p-4">

                          <p className="text-sm font-semibold mb-2">
                            OCR Extracted Text
                          </p>

                          <p className="text-sm text-muted-foreground whitespace-pre-line">
                            {document.extracted_text}
                          </p>

                        </div>
                      )}

                    </div>
                  ))}

                </div>
              )}

            </div>

          </div>
        )}

        {/* Back */}
        <button
          onClick={() => navigate("/")}
          className="mt-8 text-sm text-muted-foreground hover:text-primary"
        >
          ← Back to Home
        </button>

      </div>
    </div>
  );
};

export default DoctorDashboard;