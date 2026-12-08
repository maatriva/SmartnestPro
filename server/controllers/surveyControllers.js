import pool from "../db.js";
import { sendSurveyCompletionEmail } from "../services/emailService.js";

export const createSurvey = async (req, res) => {
  const { name, email, phone, gender, answers, user_id } = req.body;

  if (!answers || (typeof answers === "object" && Object.keys(answers).length === 0)) {
    return res.status(400).json({ error: "Survey answers are required." });
  }

  try {
    const sanitizedAnswers =
      typeof answers === "object" && answers !== null
        ? JSON.stringify(answers)
        : answers;

    const respondentName = name || (user_id ? "Registered User" : "Anonymous Respondent");
    const respondentEmail = email || null;

    const result = await pool.query(
      "INSERT INTO surveys (name, email, phone, gender, answers, user_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [respondentName, respondentEmail, phone || null, gender || null, sanitizedAnswers, user_id || null]
    );

    const savedSurvey = result.rows[0];

    // Asynchronously notify contact@maatriva.co.in without blocking response
    sendSurveyCompletionEmail({
      surveyId: savedSurvey?.id,
      name: respondentName,
      email: respondentEmail,
      phone: phone || null,
      gender: gender || null,
      answers,
      createdAt: savedSurvey?.created_at,
    }).catch((err) => {
      console.error("[Survey Controller] Email dispatch error:", err);
    });

    res.status(201).json({
      message: "Survey submitted successfully",
      survey: savedSurvey,
    });
  } catch (error) {
    console.error("Error saving survey:", error);
    // Explicitly return the error details to help debug the 500 code
    res.status(500).json({ 
      error: "Detailed Server Error", 
      message: error.message,
      code: error.code,
      detail: error.detail
    });
  }
};

export const getSurveys = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM surveys ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching surveys:", error);
    res.status(500).json({ error: "Failed to fetch surveys" });
  }
};
