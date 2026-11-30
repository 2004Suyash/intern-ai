import { Allocation } from "../../src/models/Allocation";
import { Application } from "../../src/models/Application";
import { Company } from "../../src/models/Company";
import { Internship } from "../../src/models/Internship";
import { Student } from "../../src/models/Student";
import { INTERNSHIP_TEMPLATES, LOCATIONS_DATA } from "../data/seedConstants";

export async function seedCoreWorkflow(
  companyProfiles: InstanceType<typeof Company>[],
  studentProfiles: InstanceType<typeof Student>[]
) {
  const startDate = new Date("2025-08-01");
  const endDate6 = new Date("2026-01-31");
  const endDate3 = new Date("2025-10-31");
  const deadline = new Date("2025-07-25");

  const internships: InstanceType<typeof Internship>[] = [];
  for (let i = 0; i < INTERNSHIP_TEMPLATES.length; i++) {
    const tmpl = INTERNSHIP_TEMPLATES[i];
    const company = companyProfiles[i % companyProfiles.length];
    const loc = LOCATIONS_DATA[i % LOCATIONS_DATA.length];
    const endDate = tmpl.dur === "6 Months" ? endDate6 : endDate3;

    const intern = await Internship.create({
      companyId: company._id,
      companyName: company.companyName,
      title: tmpl.title,
      description: `${tmpl.title} role at ${company.companyName}. Join our team and work on real-world ${tmpl.sector} projects. You will gain hands-on experience with ${tmpl.skills.slice(0, 3).join(", ")} and more.`,
      sector: tmpl.sector,
      requiredSkills: tmpl.skills,
      qualification: "B.Tech / B.E. / B.Sc",
      eligibleBranches: tmpl.branches,
      minimumCGPA: tmpl.cgpa,
      state: loc.state,
      city: loc.city,
      workMode: tmpl.mode as "Remote" | "Hybrid" | "On-site",
      duration: tmpl.dur,
      stipendMin: tmpl.stipMin,
      stipendMax: tmpl.stipMax,
      totalSeats: tmpl.seats,
      availableSeats: tmpl.seats,
      startDate,
      endDate,
      applicationDeadline: deadline,
      status: "Active",
      isPublished: true,
    });
    internships.push(intern);
  }
  console.log(`✅ Seeded ${internships.length} internships`);

  const appStatuses = [
    "Applied",
    "Shortlisted",
    "Applied",
    "Applied",
    "Rejected",
    "Applied",
    "Shortlisted",
    "Applied",
  ];
  let appCount = 0;

  for (const student of studentProfiles.slice(0, 15)) {
    const internCount = 2 + Math.floor(Math.random() * 3);
    const chosen = [...internships].sort(() => Math.random() - 0.5).slice(0, internCount);

    for (const intern of chosen) {
      const status = appStatuses[appCount % appStatuses.length] as
        | "Applied"
        | "Shortlisted"
        | "Rejected";
      try {
        await Application.create({
          studentId: student._id,
          internshipId: intern._id,
          companyId: intern.companyId,
          studentName: student.fullName,
          internshipTitle: intern.title,
          companyName: intern.companyName,
          matchScore: 55 + Math.floor(Math.random() * 40),
          scoreBreakdown: {
            skillMatch: 50 + Math.floor(Math.random() * 50),
            qualification: 60 + Math.floor(Math.random() * 40),
            location: 40 + Math.floor(Math.random() * 60),
            interest: 50 + Math.floor(Math.random() * 50),
            experience: 30 + Math.floor(Math.random() * 70),
          },
          status,
          appliedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        });
        appCount++;
        if (status === "Shortlisted") {
          await Internship.findByIdAndUpdate(intern._id, {
            $inc: { totalApplications: 1, shortlistedCount: 1 },
          });
        } else {
          await Internship.findByIdAndUpdate(intern._id, {
            $inc: { totalApplications: 1 },
          });
        }
      } catch {
        // Skip duplicate
      }
    }
  }
  console.log(`✅ Seeded ~${appCount} applications`);

  const cycle = "2025-07";
  let allocCount = 0;

  for (const student of studentProfiles.slice(0, 10)) {
    const intern = internships[allocCount % internships.length];
    try {
      await Allocation.create({
        studentId: student._id,
        internshipId: intern._id,
        companyId: intern.companyId,
        studentName: student.fullName,
        internshipTitle: intern.title,
        companyName: intern.companyName,
        location: `${intern.city}, ${intern.state}`,
        workMode: intern.workMode,
        startDate: intern.startDate,
        endDate: intern.endDate,
        stipend: intern.stipendMin,
        matchScore: 70 + Math.floor(Math.random() * 25),
        scoreBreakdown: {
          skillMatch: 70 + Math.floor(Math.random() * 30),
          qualification: 80 + Math.floor(Math.random() * 20),
          location: 60 + Math.floor(Math.random() * 40),
          interest: 65 + Math.floor(Math.random() * 35),
          experience: 50 + Math.floor(Math.random() * 50),
        },
        allocationRank: allocCount + 1,
        selectionReasons: [
          "Strong skill match",
          "Preferred location matched",
          "Qualification criteria satisfied",
        ],
        status: allocCount < 7 ? "Approved" : "Recommended",
        allocationCycle: cycle,
      });
      allocCount++;
    } catch {
      // Skip duplicate
    }
  }
  console.log(`✅ Seeded ${allocCount} allocations`);

  return { internships };
}
