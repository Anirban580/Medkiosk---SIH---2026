import { Router } from "express";
import { db } from "../db";

const router = Router();

// REGISTER
router.post("/register", (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = db
      .prepare("SELECT id FROM users WHERE email = ?")
      .get(normalizedEmail);

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const userRole =
      role === "doctor" || role === "patient" ? role : null;

    const result = db
      .prepare(
        "INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)"
      )
      .run(normalizedEmail, password, userRole);

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      userId: result.lastInsertRowid,
      role: userRole,
    });
  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating the account.",
    });
  }
});

// LOGIN
router.post("/login", (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = db
      .prepare(
        "SELECT id, email, password_hash, role FROM users WHERE email = ?"
      )
      .get(normalizedEmail) as
      | {
          id: number;
          email: string;
          password_hash: string;
          role: string | null;
        }
      | undefined;

    if (!user || user.password_hash !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    return res.json({
      success: true,
      message: "Login successful.",
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while logging in.",
    });
  }
});

// HOSPITAL EMAIL VERIFICATION - DEMO
router.post("/hospital-email", (req, res) => {
  try {
    const { doctorEmail, hospitalEmail } = req.body;

    if (!hospitalEmail) {
      return res.status(400).json({
        success: false,
        message: "Hospital email is required.",
      });
    }

    const normalizedHospitalEmail = hospitalEmail.trim().toLowerCase();

    // Basic email format check
    if (!normalizedHospitalEmail.includes("@")) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid hospital email address.",
      });
    }

    // Create a demo hospital name from the email address.
    // Example:
    // apollo05@gmail.com -> Apollo
    // nrs05@gmail.com -> Nrs
    // rjkar05@gmail.com -> Rjkar
    const localPart = normalizedHospitalEmail.split("@")[0];

    const cleanedName = localPart
      .replace(/[0-9._-]/g, "")
      .trim();

    const hospitalName =
      cleanedName.length > 0
        ? cleanedName.charAt(0).toUpperCase() +
          cleanedName.slice(1)
        : "Demo Hospital";

    // Generate a random 6-character demo verification code.
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let verificationCode = "";

    for (let i = 0; i < 6; i++) {
      verificationCode += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }

    console.log(
      `Demo hospital verification requested by ${doctorEmail || "doctor"}`
    );
    console.log(
      `Hospital: ${hospitalName} | Code: ${verificationCode}`
    );

    return res.json({
      success: true,
      hospitalName,
      verificationCode,
    });
  } catch (error) {
    console.error("Hospital email error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process hospital email.",
    });
  }
});

export default router;