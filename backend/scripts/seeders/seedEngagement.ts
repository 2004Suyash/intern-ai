import { Assessment } from "../../src/models/Assessment";
import { Internship } from "../../src/models/Internship";
import { Notification } from "../../src/models/Notification";
import { Student } from "../../src/models/Student";
import { User } from "../../src/models/User";

const NOTIF_MESSAGES = [
  {
    title: "Application Submitted",
    message: "Your application has been submitted successfully.",
    type: "APPLICATION" as const,
  },
  {
    title: "You've been shortlisted",
    message: "Congratulations! You have been shortlisted for an internship.",
    type: "SHORTLIST" as const,
  },
  {
    title: "Internship Allocated",
    message: "You have been allocated an internship. Check your dashboard.",
    type: "ALLOCATION" as const,
  },
  {
    title: "New Internship Available",
    message: "A new internship matching your profile is available.",
    type: "INTERNSHIP" as const,
  },
  {
    title: "Profile Reminder",
    message: "Complete your profile to improve your match score.",
    type: "SYSTEM" as const,
  },
];

export async function seedEngagementData(
  adminUser: InstanceType<typeof User>,
  studentProfiles: InstanceType<typeof Student>[],
  internships: InstanceType<typeof Internship>[]
): Promise<void> {
  for (const student of studentProfiles.slice(0, 10)) {
    const notif = NOTIF_MESSAGES[Math.floor(Math.random() * NOTIF_MESSAGES.length)];
    await Notification.create({
      userId: student.userId,
      title: notif.title,
      message: notif.message,
      type: notif.type,
      isRead: Math.random() > 0.5,
    });
  }

  await Notification.create({
    userId: adminUser._id,
    title: "System Ready",
    message: "SIH25033 platform seeded successfully.",
    type: "SYSTEM",
    isRead: false,
  });
  console.log("✅ Seeded notifications");

  await Assessment.deleteMany({});
  for (let i = 0; i < 5; i++) {
    const intern = internships[i];
    await Assessment.create({
      title: `${intern.title} — Skill Assessment`,
      description: `Assess your skills for the ${intern.title} role at ${intern.companyName}.`,
      internshipId: intern._id,
      companyId: intern.companyId,
      duration: 30,
      totalMarks: 50,
      passingMarks: 30,
      status: "Published",
      questions: [
        {
          question: "Which of the following is a JavaScript framework for building UIs?",
          type: "MCQ",
          options: ["Django", "React", "Spring Boot", "Laravel"],
          correctAnswer: "React",
          marks: 10,
          explanation: "React is a JavaScript library for building user interfaces.",
        },
        {
          question: "What does REST stand for?",
          type: "MCQ",
          options: [
            "Rapid Execution State Transfer",
            "Representational State Transfer",
            "Remote Execution State Test",
            "None of the above",
          ],
          correctAnswer: "Representational State Transfer",
          marks: 10,
          explanation: "REST = Representational State Transfer.",
        },
        {
          question: "Which of the following are NoSQL databases?",
          type: "MULTIPLE_SELECT",
          options: ["MySQL", "MongoDB", "PostgreSQL", "Redis"],
          correctAnswer: ["MongoDB", "Redis"],
          marks: 15,
          explanation: "MongoDB and Redis are NoSQL databases.",
        },
        {
          question: "Git is a version control system.",
          type: "TRUE_FALSE",
          options: ["True", "False"],
          correctAnswer: "True",
          marks: 5,
          explanation: "Git is a distributed version control system.",
        },
        {
          question: "Which HTTP method is used to UPDATE a resource?",
          type: "MCQ",
          options: ["GET", "POST", "PUT", "DELETE"],
          correctAnswer: "PUT",
          marks: 10,
          explanation: "PUT is used to update an existing resource.",
        },
      ],
    });
  }
  console.log("✅ Seeded 5 assessments with questions");
}
