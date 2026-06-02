/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const port = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini API client on the server side
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }

  // Server-side in-memory storage for SMS Alerts & Reminders to allow true persistence across requests
  const smsAlertsQueue: Array<{
    id: string;
    phoneNumber: string;
    patientName: string;
    eventType: string;
    scheduledTime: string;
    status: 'PENDING' | 'SENT' | 'FAILED';
    message: string;
  }> = [
    {
      id: 'sms-init-1',
      phoneNumber: '+254711223344',
      patientName: 'Asha Omondi',
      eventType: 'pregnancy-tip',
      scheduledTime: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes from now
      status: 'PENDING',
      message: 'SalamaCare Tip of the Week: At Week 28, start tracking babys kick count daily. Count 10 kicks in 2 hours.'
    },
    {
      id: 'sms-init-2',
      phoneNumber: '+254722556677',
      patientName: 'Maria Wairimu',
      eventType: 'appointment',
      scheduledTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
      status: 'PENDING',
      message: 'Reminder: Your maternal care visit at Village Aid Center is scheduled for tomorrow at 9:00 AM.'
    }
  ];

  // API endpoints FIRST

  // AI Symptom Checker Proxy using Gemini API
  app.post("/api/symptom-checker", async (req, res) => {
    const { sex, ageString, pregnancyStatus, weekOfPregnancy, symptoms, duration } = req.body;

    if (!symptoms || symptoms.trim() === '') {
      return res.status(400).json({ error: "Symptoms description is required" });
    }

    if (!ai) {
      // Graceful error fallback as defined in guidelines
      return res.status(503).json({
        error: "Gemini API key is not configured in the AI Studio environment. Please set GEMINI_API_KEY in the Secrets panel."
      });
    }

    try {
      const userContextPrompt = `
        Patient Profile:
        - Biological Sex: ${sex || 'Not specified'}
        - Age: ${ageString || 'Not specified'}
        - Currently Pregnant: ${pregnancyStatus ? 'Yes' : 'No'}
        ${pregnancyStatus && weekOfPregnancy ? `- Week of Pregnancy: ${weekOfPregnancy} weeks` : ''}

        Reported Symptoms:
        - Description: "${symptoms}"
        - Duration: ${duration || 'Not specified'}

        Analyze these symptoms. Assess preliminary possibilities and map triage severity.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userContextPrompt,
        config: {
          systemInstruction: `
            You are a compassionate, professional AI Symptom & Triage Screening assistant named SalamaCare Guide.
            Your role is to help rural and under-served individuals triage their symptoms safely where doctor shortages exist.
            
            IMPORTANT:
            - ALWAYS output structured JSON strictly matching the requested schema.
            - Provide clear advice. If conditions sound dangerous, use CRITICAL or WARNING triages and give direct advice to seek immediate local clinic transport.
            - Under recommendedSpecialist, specify a concrete medical worker (e.g. OB-GYN, General Doctor, Nursery Lead, Clinical Officer).
            - Do not mention diagnostic accuracy limitations in a way that creates panic, but maintain a helpful clinical tone.
          `,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              triageLevel: {
                type: Type.STRING,
                description: "Must be exactly one of: CRITICAL, WARNING, ROUTINE, or ADVICE.",
              },
              possibleConditions: {
                type: Type.ARRAY,
                description: "List of 1 to 3 realistic primary conditions that explain the symptoms.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "Condition name (e.g., Severe Pre-Eclampsia, Malaria, Dehydration, Braxton Hicks)" },
                    probability: { type: Type.STRING, description: "Must be: High, Medium, or Low" },
                    description: { type: Type.STRING, description: "One-sentence friendly health description of what this condition is." }
                  },
                  required: ["name", "probability", "description"]
                }
              },
              urgencyRecommendation: {
                type: Type.STRING,
                description: "A reassuring but clear action statement explaining how urgently the patient must consult healthcare."
              },
              homeCareAdvice: {
                type: Type.ARRAY,
                description: "List of 2 to 4 safe, practical, offline baseline recommendations (e.g. hydration, specific resting postures, warm salts).",
                items: { type: Type.STRING }
              },
              recommendedSpecialist: {
                type: Type.STRING,
                description: "Specifies what type of provider is best to seek first (e.g., OB-GYN Specialist, Community Health Nurse, Clinical Officer)."
              }
            },
            required: [
              "triageLevel",
              "possibleConditions",
              "urgencyRecommendation",
              "homeCareAdvice",
              "recommendedSpecialist"
            ]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response received from the Gemini model");
      }

      // Parse and return JSON
      const parsedDiagnosis = JSON.parse(responseText.trim());
      res.json({ success: true, result: parsedDiagnosis });

    } catch (error: any) {
      console.error("Gemini API Error details:", error);
      res.status(500).json({
        error: "An error occurred during diagnostic screening. Please try again or visit your local outpost.",
        details: error?.message || String(error)
      });
    }
  });

  // SMS Scheduler Service
  app.get("/api/sms/queue", (req, res) => {
    res.json(smsAlertsQueue);
  });

  app.post("/api/sms/queue", (req, res) => {
    const { phoneNumber, patientName, eventType, message, scheduledTime } = req.body;

    if (!phoneNumber || !patientName || !message) {
      return res.status(400).json({ error: "Phone number, patient name, and alert message are required." });
    }

    const newAlert = {
      id: `sms-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      phoneNumber: phoneNumber.trim(),
      patientName: patientName.trim(),
      eventType: eventType || 'appointment',
      scheduledTime: scheduledTime ? new Date(scheduledTime).toISOString() : new Date().toISOString(),
      status: 'PENDING' as const,
      message: message.trim()
    };

    smsAlertsQueue.unshift(newAlert);
    res.status(201).json({ success: true, alert: newAlert });
  });

  // Action: Trigger sending a pending SMS immediately
  app.post("/api/sms/trigger/:id", (req, res) => {
    const { id } = req.params;
    const alertIndex = smsAlertsQueue.findIndex(a => a.id === id);

    if (alertIndex === -1) {
      return res.status(404).json({ error: "SMS Alert not found in local scheduler database." });
    }

    // Update status to SENT
    smsAlertsQueue[alertIndex].status = 'SENT';
    res.json({ success: true, alert: smsAlertsQueue[alertIndex] });
  });

  // Action: Cancel planned SMS alert
  app.delete("/api/sms/cancel/:id", (req, res) => {
    const { id } = req.params;
    const alertIndex = smsAlertsQueue.findIndex(a => a.id === id);

    if (alertIndex === -1) {
      return res.status(404).json({ error: "SMS Alert not found in scheduler." });
    }

    // Remove from in-memory queue
    const cancelledMsg = smsAlertsQueue.splice(alertIndex, 1);
    res.json({ success: true, message: "Cancelled alert successfully.", deletedAlert: cancelledMsg[0] });
  });

  // Vite middleware integration for build options
  if (process.env.NODE_ENV !== "production") {
    // Dynamically import Vite since it is a devDependency
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static asset delivery
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`SalamaCare Healthcare server starting on port ${port} in node_env config`);
  });
}

startServer().catch(err => {
  console.error("Critical server starting error: ", err);
  process.exit(1);
});
