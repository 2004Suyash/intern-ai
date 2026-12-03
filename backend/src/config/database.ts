import mongoose from "mongoose";
import { env } from "./env";

import { Admin } from "../models/Admin";
import { Allocation } from "../models/Allocation";
import { Application } from "../models/Application";
import { Assessment } from "../models/Assessment";
import { AssessmentAttempt } from "../models/AssessmentAttempt";
import { AuditLog } from "../models/AuditLog";
import { CareerRoadmap } from "../models/CareerRoadmap";
import { CheckIn } from "../models/CheckIn";
import { Company } from "../models/Company";
import { Evaluation } from "../models/Evaluation";
import { Feedback } from "../models/Feedback";
import { Internship } from "../models/Internship";
import { Location } from "../models/Location";
import { Notification } from "../models/Notification";
import { Recommendation } from "../models/Recommendation";
import { Report } from "../models/Report";
import { Resume } from "../models/Resume";
import { Rule } from "../models/Rule";
import { Sector } from "../models/Sector";
import { Skill } from "../models/Skill";
import { SkillEvidence } from "../models/SkillEvidence";
import { Student } from "../models/Student";
import { Swap } from "../models/Swap";
import { User } from "../models/User";

const MONGO_OPTIONS: mongoose.ConnectOptions = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  family: 4,
};

let hasConnectedOnce = false;
let indexesInitialized = false;
let connectingPromise: Promise<void> | null = null;

const REGISTERED_MODELS = [
  User,
  Student,
  Company,
  Admin,
  Internship,
  Application,
  Allocation,
  Skill,
  Sector,
  Location,
  Notification,
  Rule,
  Assessment,
  AssessmentAttempt,
  Feedback,
  AuditLog,
  Evaluation,
  Recommendation,
  Resume,
  CheckIn,
  Swap,
  CareerRoadmap,
  Report,
  SkillEvidence,
];

async function initializeCollectionsAndIndexes(): Promise<void> {
  await Promise.all(
    REGISTERED_MODELS.map(async (model) => {
      try {
        await model.createCollection();
      } catch {
        // Collection already exists — safe to ignore
      }
      await model.createIndexes();
    })
  );
  console.log(`✅ Initialized ${REGISTERED_MODELS.length} MongoDB collections & indexes`);
}

export async function connectDatabase(): Promise<void> {
  if (mongoose.connection.readyState === 1) return;
  if (connectingPromise) return connectingPromise;

  connectingPromise = (async () => {
    try {
      await mongoose.connect(env.mongoUri, MONGO_OPTIONS);
      hasConnectedOnce = true;
      console.log(
        `✅ MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`
      );
      if (!indexesInitialized) {
        await initializeCollectionsAndIndexes();
        indexesInitialized = true;
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`❌ MongoDB connection failed: ${message}`);
      if (message.includes("IP") || message.includes("whitelist") || message.includes("SSL alert")) {
        console.error(
          "👉 Atlas IP Whitelist Action: Open MongoDB Atlas -> Security -> Network Access -> Add Current IP Address (or 0.0.0.0/0 for dynamic dev IPs)."
        );
      }
      console.warn("⚠️  Running Express server in resilient mode (database offline).");
    } finally {
      connectingPromise = null;
    }
  })();

  return connectingPromise;
}

mongoose.connection.on("disconnected", () => {
  if (hasConnectedOnce) {
    console.warn("⚠️  MongoDB disconnected");
  }
});

mongoose.connection.on("reconnected", () => {
  console.log("🔄 MongoDB reconnected");
});

export function disconnectDatabase(): Promise<void> {
  return mongoose.disconnect();
}
