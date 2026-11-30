import { Admin } from "../../src/models/Admin";
import { Company } from "../../src/models/Company";
import { Student } from "../../src/models/Student";
import { User } from "../../src/models/User";
import { hashPassword } from "../../src/utils/password";
import { COMPANY_DATA, STUDENT_DATA } from "../data/seedConstants";

export async function seedUsersAndProfiles() {
  const adminPwd = await hashPassword("Admin@123");
  const adminUser = await User.create({
    name: "System Admin",
    email: "admin@sih25033.com",
    password: adminPwd,
    role: "admin",
    isEmailVerified: true,
    isActive: true,
  });
  await Admin.create({
    userId: adminUser._id,
    fullName: "System Admin",
    email: "admin@sih25033.com",
    department: "PM Internship Directorate",
    designation: "Super Administrator",
    accessLevel: "super_admin",
    isActive: true,
  });
  console.log("✅ Admin created — admin@sih25033.com / Admin@123");

  const companyPwd = await hashPassword("Company@123");
  const companyProfiles: InstanceType<typeof Company>[] = [];

  for (const c of COMPANY_DATA) {
    const user = await User.create({
      name: c.name,
      email: c.email,
      password: companyPwd,
      role: "company",
      isEmailVerified: true,
      isActive: true,
    });
    const company = await Company.create({
      userId: user._id,
      companyName: c.name,
      email: c.email,
      industry: c.industry,
      city: c.city,
      state: c.state,
      companySize: c.size,
      description: `${c.name} is a leading company in ${c.industry}.`,
      verificationStatus: "Verified",
      isActive: true,
    });
    companyProfiles.push(company);
  }
  console.log(`✅ Seeded ${COMPANY_DATA.length} companies`);

  const demoCompanyUser = await User.create({
    name: "Demo Company",
    email: "company@sih25033.com",
    password: await hashPassword("Company@123"),
    role: "company",
    isEmailVerified: true,
    isActive: true,
  });
  await Company.create({
    userId: demoCompanyUser._id,
    companyName: "Demo Company Pvt Ltd",
    email: "company@sih25033.com",
    industry: "Software Development",
    city: "Bengaluru",
    state: "Karnataka",
    description: "Demo company for testing.",
    verificationStatus: "Verified",
    isActive: true,
  });

  const studentPwd = await hashPassword("Student@123");
  const studentProfiles: InstanceType<typeof Student>[] = [];

  for (const s of STUDENT_DATA) {
    const user = await User.create({
      name: s.name,
      email: s.email,
      password: studentPwd,
      role: "student",
      isEmailVerified: true,
      isActive: true,
    });
    const student = await Student.create({
      userId: user._id,
      fullName: s.name,
      email: s.email,
      university: s.university,
      branch: s.branch,
      degree: s.degree,
      cgpa: s.cgpa,
      graduationYear: 2025,
      city: s.city,
      state: s.state,
      skills: s.skills.map((sk) => ({ name: sk, level: "Intermediate", yearsOfExperience: 1 })),
      interests: s.interests,
      preferredLocations: s.pLoc,
      preferredSectors: s.pSec,
      preferredWorkMode: s.wMode,
      profileCompletion: 75,
      verificationStatus: "Verified",
      isActive: true,
      education: [
        {
          degree: s.degree,
          branch: s.branch,
          institution: s.university,
          cgpa: s.cgpa,
          startYear: 2021,
          isCurrently: true,
        },
      ],
    });
    studentProfiles.push(student);
  }

  const demoStudentUser = await User.create({
    name: "Demo Student",
    email: "student@sih25033.com",
    password: await hashPassword("Student@123"),
    role: "student",
    isEmailVerified: true,
    isActive: true,
  });
  const demoStudent = await Student.create({
    userId: demoStudentUser._id,
    fullName: "Demo Student",
    email: "student@sih25033.com",
    university: "IIT Bombay",
    branch: "Computer Science",
    degree: "B.Tech",
    cgpa: 8.5,
    graduationYear: 2025,
    city: "Mumbai",
    state: "Maharashtra",
    skills: [
      { name: "React", level: "Advanced", yearsOfExperience: 2 },
      { name: "Node.js", level: "Intermediate", yearsOfExperience: 1 },
      { name: "TypeScript", level: "Intermediate", yearsOfExperience: 1 },
    ],
    interests: ["Web Development", "Full Stack"],
    preferredLocations: ["Mumbai", "Pune", "Bengaluru"],
    preferredSectors: ["Software Development", "Information Technology"],
    preferredWorkMode: "Hybrid",
    profileCompletion: 85,
    verificationStatus: "Verified",
    isActive: true,
    education: [
      {
        degree: "B.Tech",
        branch: "Computer Science",
        institution: "IIT Bombay",
        cgpa: 8.5,
        startYear: 2021,
        isCurrently: true,
      },
    ],
  });
  studentProfiles.push(demoStudent);
  console.log(`✅ Seeded ${STUDENT_DATA.length + 1} students`);

  return { adminUser, companyProfiles, studentProfiles };
}
