import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PatientHealthForm = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [previousHospitalVisit, setPreviousHospitalVisit] = useState("");
  const [previousConditions, setPreviousConditions] = useState("");
  const [previousSurgery, setPreviousSurgery] = useState("");
  const [allergies, setAllergies] = useState("");
  const [currentMedication, setCurrentMedication] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    setMessage("");

    if (!fullName || !age) {
      setMessage("Please enter your name and age.");
      return;
    }

    const storedUser = localStorage.getItem("medikiosk_user");

    if (!storedUser) {
      setMessage("Please login before submitting your health information.");
      return;
    }

    const user = JSON.parse(storedUser);

    try {
      setLoading(true);

      const response = await fetch("/api/patients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          fullName,
          age: Number(age),
          previousHospitalVisit,
          previousConditions,
          previousSurgery,
          allergies,
          currentMedication,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Unable to save patient information.");
        return;
      }

      // Save the generated patient ID for the success page.
      localStorage.setItem(
        "medikiosk_patient_id",
        data.patientId
      );

      navigate("/patient-success");
    } catch (error) {
      console.error("Patient form error:", error);

      setMessage(
        "Unable to connect to the MediKiosk server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">

          <h1 className="text-3xl font-bold text-slate-900">
            Patient Health Information
          </h1>

          <p className="text-slate-600 mt-2 mb-8">
            Please provide some basic information before your consultation.
          </p>

          {/* Full Name */}
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Full Name *
          </label>

          <input
            type="text"
            value={fullName}
            onChange={(event) =>
              setFullName(event.target.value)
            }
            placeholder="Enter your full name"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-emerald-500"
          />

          {/* Age */}
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Age *
          </label>

          <input
            type="number"
            value={age}
            onChange={(event) =>
              setAge(event.target.value)
            }
            placeholder="Enter your age"
            min="1"
            max="120"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-emerald-500"
          />

          {/* Previous Hospital Visit */}
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Previous Hospital Visit
          </label>

          <textarea
            value={previousHospitalVisit}
            onChange={(event) =>
              setPreviousHospitalVisit(event.target.value)
            }
            placeholder="Have you visited a hospital before? If yes, briefly describe."
            rows={3}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />

          {/* Previous Conditions */}
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Previous Medical Conditions
          </label>

          <textarea
            value={previousConditions}
            onChange={(event) =>
              setPreviousConditions(event.target.value)
            }
            placeholder="Mention any previous medical conditions."
            rows={3}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />

          {/* Previous Surgery */}
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Previous Surgery
          </label>

          <textarea
            value={previousSurgery}
            onChange={(event) =>
              setPreviousSurgery(event.target.value)
            }
            placeholder="Mention any previous surgery, if applicable."
            rows={3}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />

          {/* Allergies */}
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Allergies
          </label>

          <textarea
            value={allergies}
            onChange={(event) =>
              setAllergies(event.target.value)
            }
            placeholder="List any known allergies."
            rows={2}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />

          {/* Current Medication */}
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Current Medication
          </label>

          <textarea
            value={currentMedication}
            onChange={(event) =>
              setCurrentMedication(event.target.value)
            }
            placeholder="List any medicines you are currently taking."
            rows={3}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />

          {/* Error */}
          {message && (
            <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {message}
            </div>
          )}

          {/* Submit */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-emerald-700 text-white rounded-lg py-3 font-medium hover:bg-emerald-800 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading
              ? "Saving Information..."
              : "Submit Health Information"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default PatientHealthForm;