import { Router } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = Router();

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY || ""
);

router.post("/summary", async (req, res) => {
  try {
    const { complaint, responses, documents, language } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Gemini API key is missing.",
      });
    }

    const patientInformation = `
Language: ${language || "English"}

Main complaint:
${complaint || "Not provided"}

Patient responses:
${JSON.stringify(responses || [], null, 2)}

Uploaded medical documents:
${JSON.stringify(documents || [], null, 2)}
`;

    const model = genAI.getGenerativeModel({
      model: "gemini-3.6-flash",
    });

    const prompt = `
You are an AI assistant supporting a doctor during a patient consultation.

Create a concise, structured PRE-CONSULTATION HISTORY SUMMARY from the information below.

Include:
1. Chief complaint
2. Symptoms/history reported by the patient
3. Relevant previous medical information
4. Uploaded-document information, if available
5. Important points the doctor should review

Do not diagnose the patient.
Do not invent missing information.
Clearly indicate information that was not provided.

This is an AI-generated draft and must be reviewed by a clinician.

Patient information:
${patientInformation}
`;

    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    return res.json({
      success: true,
      summary,
    });
  } catch (error) {
    console.error("Gemini error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate AI summary.",
    });
  }
});

export default router;