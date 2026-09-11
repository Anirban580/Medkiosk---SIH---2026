import { useState } from "react";
import { useNavigate } from "react-router-dom";

const HospitalVerification = () => {
  const navigate = useNavigate();
  const [hospitalEmail, setHospitalEmail] = useState("");

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();

    if (!hospitalEmail) {
      alert("Please enter the hospital email.");
      return;
    }

    navigate("/doctor-verification");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">
            Hospital Affiliation
          </h1>

          <p className="text-muted-foreground mt-2">
            Verify your hospital affiliation
          </p>
        </div>

        <form
          onSubmit={handleVerify}
          className="rounded-2xl border bg-card p-6 shadow-sm space-y-5"
        >

          <div>
            <label className="block text-sm font-medium mb-2">
              Hospital Email
            </label>

            <input
              type="email"
              value={hospitalEmail}
              onChange={(e) => setHospitalEmail(e.target.value)}
              placeholder="doctor@demohospital.example"
              className="w-full rounded-lg border bg-background px-4 py-3"
            />
          </div>

          <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
            Demo verification: a verification code will be sent to
            the provided hospital email.
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-primary text-primary-foreground py-3 font-medium"
          >
            Verify Hospital
          </button>

        </form>

      </div>
    </div>
  );
};

export default HospitalVerification;