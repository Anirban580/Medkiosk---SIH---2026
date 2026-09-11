import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Copy, ArrowRight } from "lucide-react";

const PatientSuccess = () => {
  const navigate = useNavigate();

  const [patientId, setPatientId] = useState("");

  useEffect(() => {
    const savedPatientId = localStorage.getItem(
      "medikiosk_patient_id"
    );

    if (savedPatientId) {
      setPatientId(savedPatientId);
    }
  }, []);

  const copyPatientId = async () => {
    if (!patientId) return;

    try {
      await navigator.clipboard.writeText(patientId);
      alert("Patient ID copied.");
    } catch (error) {
      console.error("Copy error:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50">
      <div className="w-full max-w-md text-center">

        <div className="rounded-2xl border bg-white p-8 shadow-sm">

          {/* Success icon */}
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle
                className="text-emerald-600"
                size={36}
              />
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-3 text-slate-900">
            Registration Successful!
          </h1>

          <p className="text-slate-600 mb-6">
            Your MediKiosk patient profile has been created successfully.
          </p>

          {/* Patient ID */}
          <div className="rounded-xl bg-slate-100 p-5 mb-4">
            <p className="text-sm text-slate-500 mb-2">
              Your Patient ID
            </p>

            <div className="flex items-center justify-center gap-3">
              <p className="text-xl font-bold tracking-wider text-slate-900 break-all">
                {patientId || "Patient ID unavailable"}
              </p>

              {patientId && (
                <button
                  type="button"
                  onClick={copyPatientId}
                  className="p-2 rounded-lg hover:bg-white transition"
                  title="Copy Patient ID"
                >
                  <Copy size={18} />
                </button>
              )}
            </div>
          </div>

          <p className="text-xs text-slate-500 mb-6">
            Please keep your Patient ID for your MediKiosk consultation.
          </p>

          {/* Continue */}
          <button
            type="button"
            onClick={() => navigate("/kiosk")}
            className="w-full rounded-lg bg-emerald-700 text-white py-3 font-medium flex items-center justify-center gap-2 hover:bg-emerald-800 transition"
          >
            Continue to MediKiosk
            <ArrowRight size={18} />
          </button>

        </div>
      </div>
    </div>
  );
};

export default PatientSuccess;