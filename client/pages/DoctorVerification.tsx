import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck, Building2 } from "lucide-react";

const DoctorVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const doctorEmail = location.state?.email || "";

  const [hospitalEmail, setHospitalEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleHospitalEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!hospitalEmail.trim()) {
      setError("Please enter the hospital email address.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/hospital-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          doctorEmail,
          hospitalEmail: hospitalEmail.trim().toLowerCase(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to process hospital email.");
        return;
      }

      navigate("/hospital-code-verification", {
        state: {
          doctorEmail,
          hospitalEmail: hospitalEmail.trim().toLowerCase(),
          hospitalName: data.hospitalName,
          verificationCode: data.verificationCode,
        },
      });
    } catch (error) {
      console.error("Hospital email error:", error);
      setError("Unable to connect to the MediKiosk server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border bg-card p-8 shadow-sm">

        <div className="mb-8">
          <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-emerald-100">
            <ShieldCheck className="h-9 w-9 text-emerald-700" />
          </div>

          <h1 className="text-4xl font-bold mb-3">
            Hospital Verification
          </h1>

          <p className="text-lg text-muted-foreground">
            Enter the hospital email address associated with your
            doctor account.
          </p>
        </div>

        <form onSubmit={handleHospitalEmail} className="space-y-6">

          <div>
            <label className="block text-sm font-medium mb-2">
              Hospital Email Address
            </label>

            <div className="relative">
              <Building2
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              />

              <input
                type="email"
                value={hospitalEmail}
                onChange={(e) => setHospitalEmail(e.target.value)}
                placeholder="Example: apollo05@gmail.com"
                className="w-full rounded-xl border bg-background pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-sm text-emerald-900">
              Enter a hospital email address for the SIH prototype.
              A hospital-specific demo verification code will be
              generated on the next step.
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-primary text-primary-foreground py-4 font-semibold text-lg hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Processing..." : "Continue"}
          </button>

        </form>

        <button
          onClick={() => navigate("/doctor-login")}
          className="w-full mt-4 text-sm text-muted-foreground hover:text-primary"
        >
          ← Back to Doctor Login
        </button>

      </div>
    </div>
  );
};

export default DoctorVerification;