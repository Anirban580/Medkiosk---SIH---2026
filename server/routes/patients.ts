import { Router } from "express";
import { db } from "../db";
import fs from "fs";
import path from "path";
import { createWorker } from "tesseract.js";

const router = Router();

function generateSessionId() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  let id = "";

  for (let i = 0; i < 20; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return id;
}

function generatePatientId() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  let id = "";

  for (let i = 0; i < 14; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return id;
}

/* =========================================================
   OLD PATIENT PROFILE ROUTES
   ========================================================= */

router.post("/", (req, res) => {
  try {
    const {
      userId,
      fullName,
      age,
      previousHospitalVisit,
      previousConditions,
      previousSurgery,
      allergies,
      currentMedication,
    } = req.body;

    if (!userId || !fullName || age === undefined) {
      return res.status(400).json({
        success: false,
        message: "Required patient information is missing.",
      });
    }

    let patientId = generatePatientId();

    while (
      db
        .prepare(
          "SELECT id FROM patient_profiles WHERE patient_id = ?"
        )
        .get(patientId)
    ) {
      patientId = generatePatientId();
    }

    const result = db
      .prepare(`
        INSERT INTO patient_profiles (
          user_id,
          patient_id,
          full_name,
          age,
          previous_hospital_visit,
          previous_conditions,
          previous_surgery,
          allergies,
          current_medication
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        userId,
        patientId,
        fullName,
        age,
        previousHospitalVisit || "",
        previousConditions || "",
        previousSurgery || "",
        allergies || "",
        currentMedication || ""
      );

    return res.json({
      success: true,
      patientId,
      id: result.lastInsertRowid,
    });
  } catch (error) {
    console.error("Patient profile save error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save patient profile.",
    });
  }
});

router.get("/", (_req, res) => {
  try {
    const patients = db
      .prepare(`
        SELECT *
        FROM patient_profiles
        ORDER BY created_at DESC
      `)
      .all();

    return res.json({
      success: true,
      patients,
    });
  } catch (error) {
    console.error("Patient profile fetch error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load patient profiles.",
    });
  }
});

/* =========================================================
   START KIOSK SESSION
   ========================================================= */

router.post("/kiosk/start", (req, res) => {
  try {
    const { abhaId, language, consent } = req.body;

    if (!abhaId || !language) {
      return res.status(400).json({
        success: false,
        message: "ABHA ID and language are required.",
      });
    }

    if (!consent) {
      return res.status(400).json({
        success: false,
        message: "Patient consent is required.",
      });
    }

    let sessionId = generateSessionId();

    while (
      db
        .prepare(
          "SELECT id FROM kiosk_sessions WHERE session_id = ?"
        )
        .get(sessionId)
    ) {
      sessionId = generateSessionId();
    }

    db.prepare(`
      INSERT INTO kiosk_sessions (
        session_id,
        abha_id,
        language,
        consent,
        status
      )
      VALUES (?, ?, ?, ?, ?)
    `).run(
      sessionId,
      abhaId.trim(),
      language,
      1,
      "in_progress"
    );

    return res.json({
      success: true,
      sessionId,
    });
  } catch (error) {
    console.error("Kiosk start error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to start kiosk session.",
    });
  }
});

/* =========================================================
   SAVE PATIENT RESPONSE
   ========================================================= */

router.post("/kiosk/:sessionId/response", (req, res) => {
  try {
    const { sessionId } = req.params;

    const {
      question,
      responseText,
      responseSource,
    } = req.body;

    if (!question || !responseText) {
      return res.status(400).json({
        success: false,
        message: "Question and response are required.",
      });
    }

    const session = db
      .prepare(
        "SELECT id FROM kiosk_sessions WHERE session_id = ?"
      )
      .get(sessionId);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Kiosk session not found.",
      });
    }

    db.prepare(`
      INSERT INTO conversation_responses (
        session_id,
        question,
        response_text,
        response_source
      )
      VALUES (?, ?, ?, ?)
    `).run(
      sessionId,
      question,
      responseText,
      responseSource || "touch"
    );

    /* Save the chief complaint in kiosk_sessions too */
    if (question === "What brings you in today?") {
      db.prepare(`
        UPDATE kiosk_sessions
        SET complaint = ?
        WHERE session_id = ?
      `).run(responseText, sessionId);
    }

    return res.json({
      success: true,
      message: "Patient response saved.",
    });
  } catch (error) {
    console.error("Patient response error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save patient response.",
    });
  }
});

/* =========================================================
   DOCUMENT UPLOAD + OCR
   ========================================================= */

router.post(
  "/kiosk/:sessionId/document",
  async (req, res) => {
    try {
      const { sessionId } = req.params;

      const {
        fileName,
        mimeType,
        fileData,
      } = req.body;

      if (!fileName || !mimeType || !fileData) {
        return res.status(400).json({
          success: false,
          message: "File information is missing.",
        });
      }

      const session = db
        .prepare(
          "SELECT id FROM kiosk_sessions WHERE session_id = ?"
        )
        .get(sessionId);

      if (!session) {
        return res.status(404).json({
          success: false,
          message: "Kiosk session not found.",
        });
      }

      const uploadFolder = path.join(
        process.cwd(),
        "uploads"
      );

      if (!fs.existsSync(uploadFolder)) {
        fs.mkdirSync(uploadFolder, {
          recursive: true,
        });
      }

      const safeFileName = fileName.replace(
        /[^a-zA-Z0-9._-]/g,
        "_"
      );

      const storedName =
        `${sessionId}-${Date.now()}-${safeFileName}`;

      const filePath = path.join(
        uploadFolder,
        storedName
      );

      const base64Data = fileData.includes(",")
        ? fileData.split(",")[1]
        : fileData;

      const buffer = Buffer.from(
        base64Data,
        "base64"
      );

      fs.writeFileSync(filePath, buffer);

      /* =====================================================
         OCR USING TESSERACT.JS
         ===================================================== */

      let extractedText = "";

      if (
        mimeType === "image/jpeg" ||
        mimeType === "image/jpg" ||
        mimeType === "image/png" ||
        mimeType === "image/webp"
      ) {
        let worker;

        try {
          console.log(
            "Starting OCR for:",
            fileName
          );

          worker = await createWorker("eng");

          const result =
            await worker.recognize(buffer);

          extractedText =
            result.data.text?.trim() || "";

          console.log(
            "OCR completed. Characters extracted:",
            extractedText.length
          );
        } catch (ocrError) {
          console.error(
            "OCR error:",
            ocrError
          );
        } finally {
          if (worker) {
            try {
              await worker.terminate();
            } catch (terminateError) {
              console.error(
                "OCR worker termination error:",
                terminateError
              );
            }
          }
        }
      } else {
        console.log(
          "OCR skipped because file is not a supported image:",
          mimeType
        );
      }

      /* =====================================================
         SAVE DOCUMENT + OCR TEXT
         ===================================================== */

      const result = db
        .prepare(`
          INSERT INTO medical_documents (
            session_id,
            original_name,
            stored_name,
            file_path,
            mime_type,
            document_type,
            extracted_text
          )
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `)
        .run(
          sessionId,
          fileName,
          storedName,
          filePath,
          mimeType,
          "Medical Document",
          extractedText
        );

      return res.json({
        success: true,
        message:
          "Document uploaded successfully.",
        documentId:
          result.lastInsertRowid,
        fileName,
        extractedText,
      });
    } catch (error) {
      console.error(
        "Document upload error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Unable to store document.",
      });
    }
  }
);

/* =========================================================
   COMPLETE KIOSK SESSION
   ========================================================= */

router.post(
  "/kiosk/:sessionId/complete",
  (req, res) => {
    try {
      const { sessionId } = req.params;

      const {
        summaryText,
        aiGenerated,
      } = req.body;

      const session = db
        .prepare(
          "SELECT id FROM kiosk_sessions WHERE session_id = ?"
        )
        .get(sessionId);

      if (!session) {
        return res.status(404).json({
          success: false,
          message:
            "Kiosk session not found.",
        });
      }

      db.prepare(`
        INSERT INTO clinical_summaries (
          session_id,
          summary_text,
          ai_generated
        )
        VALUES (?, ?, ?)
        ON CONFLICT(session_id)
        DO UPDATE SET
          summary_text = excluded.summary_text,
          ai_generated = excluded.ai_generated,
          updated_at = CURRENT_TIMESTAMP
      `).run(
        sessionId,
        summaryText || "",
        aiGenerated ? 1 : 0
      );

      db.prepare(`
        UPDATE kiosk_sessions
        SET
          status = 'completed',
          completed_at = CURRENT_TIMESTAMP
        WHERE session_id = ?
      `).run(sessionId);

      return res.json({
        success: true,
        message:
          "Patient response completed.",
      });
    } catch (error) {
      console.error(
        "Kiosk completion error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Unable to complete patient response.",
      });
    }
  }
);

/* =========================================================
   GET ALL KIOSK SESSIONS
   ========================================================= */

router.get("/kiosk", (_req, res) => {
  try {
    const patients = db
      .prepare(`
        SELECT
          k.id,
          k.session_id,
          k.abha_id,
          k.language,
          k.consent,
          k.complaint,
          k.status,
          k.created_at,
          k.completed_at,
          c.summary_text,
          c.ai_generated
        FROM kiosk_sessions k
        LEFT JOIN clinical_summaries c
          ON k.session_id = c.session_id
        ORDER BY k.created_at DESC
      `)
      .all();

    return res.json({
      success: true,
      patients,
    });
  } catch (error) {
    console.error(
      "Kiosk list error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to load kiosk sessions.",
    });
  }
});

/* =========================================================
   GET ONE COMPLETE KIOSK SESSION
   ========================================================= */

router.get(
  "/kiosk/:sessionId",
  (req, res) => {
    try {
      const { sessionId } = req.params;

      const session = db
        .prepare(`
          SELECT *
          FROM kiosk_sessions
          WHERE session_id = ?
        `)
        .get(sessionId);

      if (!session) {
        return res.status(404).json({
          success: false,
          message:
            "Kiosk session not found.",
        });
      }

      const responses = db
        .prepare(`
          SELECT *
          FROM conversation_responses
          WHERE session_id = ?
          ORDER BY created_at ASC
        `)
        .all(sessionId);

      const documents = db
        .prepare(`
          SELECT *
          FROM medical_documents
          WHERE session_id = ?
          ORDER BY created_at ASC
        `)
        .all(sessionId);

      const summary = db
        .prepare(`
          SELECT *
          FROM clinical_summaries
          WHERE session_id = ?
        `)
        .get(sessionId);

      return res.json({
        success: true,
        session,
        responses,
        documents,
        summary: summary || null,
      });
    } catch (error) {
      console.error(
        "Kiosk detail error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Unable to load patient history.",
      });
    }
  }
);

export default router;