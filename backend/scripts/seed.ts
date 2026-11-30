/**
 * Seed orchestrator — realistic Indian data for SIH25033
 * Run: npm run seed
 */
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

import { Admin } from "../src/models/Admin";
import { Allocation } from "../src/models/Allocation";
import { Application } from "../src/models/Application";
import { Company } from "../src/models/Company";
import { Internship } from "../src/models/Internship";
import { Location } from "../src/models/Location";
import { Notification } from "../src/models/Notification";
import { Recommendation } from "../src/models/Recommendation";
import { Rule } from "../src/models/Rule";
import { Sector } from "../src/models/Sector";
import { Skill } from "../src/models/Skill";
import { Student } from "../src/models/Student";
import { User } from "../src/models/User";

import { seedCoreWorkflow } from "./seeders/seedCoreWorkflow";
import { seedEngagementData } from "./seeders/seedEngagement";
import { seedReferenceData } from "./seeders/seedReferenceData";
import { seedUsersAndProfiles } from "./seeders/seedUsers";

const MONGO_URI = process.env.MONGO_URI ?? "mongodb://localhost:27017/sih25033";

async function clearDatabase(): Promise<void> {
  await Promise.all([
    User.deleteMany({}),
    Student.deleteMany({}),
    Company.deleteMany({}),
    Admin.deleteMany({}),
    Internship.deleteMany({}),
    Application.deleteMany({}),
    Allocation.deleteMany({}),
    Notification.deleteMany({}),
    Rule.deleteMany({}),
    Skill.deleteMany({}),
    Sector.deleteMany({}),
    Location.deleteMany({}),
    Recommendation.deleteMany({}),
  ]);
  console.log("🗑️  Cleared existing data");
}

async function seed(): Promise<void> {
  console.log("🌱 Connecting to MongoDB...");
  await mongoose.connect(MONGO_URI);
  console.log("✅ Connected");

  await clearDatabase();
  await seedReferenceData();
  const { adminUser, companyProfiles, studentProfiles } = await seedUsersAndProfiles();
  const { internships } = await seedCoreWorkflow(companyProfiles, studentProfiles);
  await seedEngagementData(adminUser, studentProfiles, internships);

  console.log("\n✅ ========= SEED COMPLETE =========");
  console.log("📧 Demo Credentials:");
  console.log("   Admin   : admin@sih25033.com   / Admin@123");
  console.log("   Company : company@sih25033.com / Company@123");
  console.log("   Student : student@sih25033.com / Student@123");
  console.log("=".repeat(40));

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  mongoose.disconnect().finally(() => process.exit(1));
});
