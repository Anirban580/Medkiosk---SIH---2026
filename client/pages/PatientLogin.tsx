import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { User, ArrowLeft, Loader2 } from "lucide-react";

const PatientLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const registrationData = location.state as
    | {
        email?: string;
        password?: string;
        registering?: boolean;
      }
    | undefined;

  const isRegistering = registrationData?.registering === true;

  const [email, setEmail] = useState(
    registrationData?.email || ""
  );

  const [password, setPassword] = useState(
    registrationData?.password || ""
  );

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        isRegistering
          ? "/api/auth/register"
          : "/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
            role: "patient",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong.");
        return;
      }

      if (isRegistering) {
        // Save the newly created account.
        localStorage.setItem(
          "medikiosk_user",
          JSON.stringify({
            id: data.userId,
            email,
            role: "patient",
          })
        );

        // Continue to patient health information.
        navigate("/patient-health");
      } else {
        // Existing patient login.
        localStorage.setItem(
          "medikiosk_user",
          JSON.stringify(data.user)
        );

        navigate("/patient-health");
      }
    } catch (error) {
      console.error("Patient authentication error:", error);

      setMessage(
        "Unable to connect to the MediKiosk server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Back */}
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Login
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">

          {/* Icon */}
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-5">
            <User
              className="text-blue-700"
              size={24}
            />
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-slate-900">
            {isRegistering
              ? "Create Patient Account"
              : "Patient Login"}
          </h1>

          <p className="text-slate-600 mt-2 mb-8">
            {isRegistering
              ? "Create your MediKiosk patient account."
              : "Sign in to continue your MediKiosk clinical intake."}
          </p>

          {/* Email */}
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            placeholder="Enter your email"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-emerald-500"
          />

          {/* Password */}
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            placeholder={
              isRegistering
                ? "Create a password"
                : "Enter your password"
            }
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-emerald-500"
          />

          {/* Message */}
          {message && (
            <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {message}
            </div>
          )}

          {/* Button */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-emerald-700 text-white rounded-lg py-3 font-medium hover:bg-emerald-800 transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2
                  className="h-4 w-4 animate-spin"
                />
                Please wait...
              </>
            ) : isRegistering ? (
              "Create Patient Account"
            ) : (
              "Login as Patient"
            )}
          </button>

          {/* Bottom text */}
          <p className="text-center text-sm text-slate-500 mt-6">
            {isRegistering
              ? "Already have an account?"
              : "Don't have an account?"}{" "}

            <Link
              to="/login"
              className="text-emerald-700 font-medium hover:underline"
            >
              {isRegistering
                ? "Login"
                : "Register Here"}
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default PatientLogin;