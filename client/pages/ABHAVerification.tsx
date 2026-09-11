import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowRight, HeartPulse } from "lucide-react";

const ABHAVerification = () => {
  const navigate = useNavigate();

  const [abhaId, setAbhaId] = useState("");
  const [message, setMessage] = useState("");
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    const cleanId = abhaId.replace(/\s/g, "");

    if (cleanId.length !== 14 || !/^\d+$/.test(cleanId)) {
      setMessage("Please enter a valid 14-digit demo ABHA number.");
      setVerified(false);
      return;
    }

    // Demo verification only
    setMessage("ABHA ID verified successfully for this prototype.");
    setVerified(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-background">
      <div className="w-full max-w-lg">

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <HeartPulse className="w-8 h-8 text-primary" />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            Access Patient Record
          </h1>

          <p className="mt-3 text-muted-foreground text-lg">
            Enter the patient's ABHA ID to securely access their
            MediKiosk health record.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border bg-card p-7 shadow-sm">

          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              ABHA ID
            </label>

            <input
              type="text"
              value={abhaId}
              onChange={(e) => {
                setAbhaId(e.target.value.replace(/\D/g, "").slice(0, 14));
                setMessage("");
                setVerified(false);
              }}
              placeholder="Enter 14-digit ABHA number"
              className="w-full rounded-xl border px-4 py-3 bg-background outline-none focus:ring-2 focus:ring-primary"
            />

            <p className="text-xs text-muted-foreground mt-2">
              Demo prototype: do not enter a real person's ABHA number.
            </p>
          </div>

          {/* Verify button */}
          {!verified && (
            <button
              onClick={handleVerify}
              className="w-full rounded-xl bg-primary text-primary-foreground py-3 font-medium flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              <ShieldCheck className="w-5 h-5" />
              Verify ABHA ID
            </button>
          )}

          {/* Message */}
          {message && (
            <div
              className={`mt-5 rounded-xl p-4 text-sm ${
                verified
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {message}
            </div>
          )}

          {/* Continue */}
          {verified && (
            <button
              onClick={() => navigate("/kiosk")}
              className="mt-4 w-full rounded-xl bg-primary text-primary-foreground py-3 font-medium flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              Continue to Patient Record
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

        </div>

        {/* Small footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          MediKiosk • Secure Patient History Access
        </p>

      </div>
    </div>
  );
};

export default ABHAVerification;