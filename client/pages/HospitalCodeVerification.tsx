import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck, Building2, KeyRound } from "lucide-react";

const HospitalCodeVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const doctorEmail = location.state?.doctorEmail || "";
  const hospitalEmail = location.state?.hospitalEmail || "";
  const hospitalName = location.state?.hospitalName || "Hospital";
  const verificationCode = location.state?.verificationCode || "";

  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleVerification = (e: React.FormEvent) => {
    e.preventDefault();

    if (!code.trim()) {
      setError("Please enter the verification code.");
      return;
    }

    if (code.trim().toUpperCase() !== verificationCode.toUpperCase()) {
      setError("Incorrect verification code. Please try again.");
      return;
    }

    navigate("/doctor-dashboard", {
      state: {
        email: doctorEmail,
        hospitalEmail,
        hospitalName,
        verified: true,
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border bg-card p-8 shadow-sm">

        <div className="mb-8">
          <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-emerald-100">
            <ShieldCheck className="h-9 w-9 text-emerald-700" />
          </div>

          <h1 className="text-4xl font-bold mb-3">
            Verification Code
          </h1>

          <p className="text-lg text-muted-foreground">
            Your hospital has been identified. Use the demo
            verification code below to continue.
          </p>
        </div>

        <div className="space-y-5">

          <div className="rounded-xl border bg-muted/30 p-4">
            <div className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-primary" />

              <div>
                <p className="text-xs text-muted-foreground">
                  Hospital
                </p>

                <p className="font-semibold">
                  {hospitalName}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
            <p className="text-sm text-emerald-800 mb-2">
              Hospital Demo Verification Code
            </p>

            <p className="text-3xl font-bold tracking-widest text-emerald-900">
              {verificationCode}
            </p>

            <p className="text-xs text-emerald-700 mt-3">
              This code is generated for the current SIH prototype
              demonstration.
            </p>
          </div>

          <form onSubmit={handleVerification} className="space-y-5">

            <div>
              <label className="block text-sm font-medium mb-2">
                Enter Verification Code
              </label>

              <div className="relative">
                <KeyRound
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Enter the code shown above"
                  className="w-full rounded-xl border bg-background pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-primary text-primary-foreground py-4 font-semibold text-lg hover:opacity-90"
            >
              Verify & Continue
            </button>

          </form>

          <button
            onClick={() => navigate("/doctor-verification")}
            className="w-full text-sm text-muted-foreground hover:text-primary"
          >
            ← Change Hospital Email
          </button>

        </div>
      </div>
    </div>
  );
};

export default HospitalCodeVerification;