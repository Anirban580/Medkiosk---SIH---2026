import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  Stethoscope,
  ArrowRight,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    // For now, continue to the patient login flow.
    // We will connect real backend role detection next.
    navigate("/patient-login", {
      state: { email },
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    // After entering account details,
    // choose whether this is a patient or doctor account.
    navigate("/patient-login", {
      state: {
        email,
        password,
        registering: true,
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {mode === "login"
              ? "Welcome to MediKiosk"
              : "Create your MediKiosk account"}
          </h1>

          <p className="text-muted-foreground">
            {mode === "login"
              ? "Sign in to continue"
              : "Enter your email and create a password"}
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">

          <form
            onSubmit={
              mode === "login"
                ? handleLogin
                : handleRegister
            }
            className="space-y-5"
          >

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border bg-background pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === "login"
                      ? "Enter your password"
                      : "Create a password"
                  }
                  className="w-full rounded-lg border bg-background pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Main button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-primary text-primary-foreground py-3 font-medium flex items-center justify-center gap-2 hover:opacity-90"
            >
              {mode === "login" ? "Login" : "Continue"}
              <ArrowRight size={18} />
            </button>

          </form>

          {/* Switch between Login and Register */}
          <div className="text-center mt-6">

            {mode === "login" ? (
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className="text-primary font-medium hover:underline"
                >
                  Register Here
                </button>
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="text-primary font-medium hover:underline"
                >
                  Login
                </button>
              </p>
            )}

          </div>

        </div>

        {/* Role buttons will be added in the next step */}
        {mode === "register" && (
          <div className="mt-6 space-y-3">

            <p className="text-center text-sm text-muted-foreground mb-3">
              Choose your account type
            </p>

            <button
              onClick={() => navigate("/patient-login", {
                state: {
                  email,
                  password,
                  registering: true,
                },
              })}
              className="w-full rounded-xl border bg-card p-4 text-left hover:border-primary transition"
            >
              <div className="flex items-center gap-3">
                <User size={24} className="text-primary" />

                <div>
                  <h2 className="font-semibold">
                    Patient
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    Create a patient account
                  </p>
                </div>
              </div>
            </button>

            <button
              onClick={() => navigate("/doctor-login", {
                state: {
                  email,
                  password,
                  registering: true,
                },
              })}
              className="w-full rounded-xl border bg-card p-4 text-left hover:border-primary transition"
            >
              <div className="flex items-center gap-3">
                <Stethoscope
                  size={24}
                  className="text-primary"
                />

                <div>
                  <h2 className="font-semibold">
                    Doctor
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    Create a doctor account
                  </p>
                </div>
              </div>
            </button>

          </div>
        )}

        <div className="text-center mt-6">
          <button
            onClick={() => navigate("/")}
            className="text-sm text-muted-foreground hover:text-primary"
          >
            ← Back to Home
          </button>
        </div>

      </div>
    </div>
  );
};

export default Login;