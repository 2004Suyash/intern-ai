import { Allocation } from "../models/Allocation";
import { Application } from "../models/Application";
import { Internship } from "../models/Internship";

export async function getFairnessMetrics(internshipId?: string) {
  const appQuery: Record<string, unknown> = internshipId ? { internshipId } : {};
  const allocQuery: Record<string, unknown> = internshipId ? { internshipId } : {};

  const [totalApplicants, allocations, internships] = await Promise.all([
    Application.countDocuments(appQuery),
    Allocation.find(allocQuery).lean(),
    internshipId
      ? Internship.find({ _id: internshipId }).lean()
      : Internship.find({ status: "Active" }).lean(),
  ]);

  const allocated = allocations.filter((a) => a.status === "Approved").length;
  const waitlisted = allocations.filter((a) =>
    ["Waitlisted", "Recommended"].includes(a.status)
  ).length;
  const notAlloc = totalApplicants - allocated - waitlisted;
  const totalSeats = internships.reduce((sum, item) => sum + item.totalSeats, 0);
  const seatUtil = totalSeats > 0 ? Math.round((allocated / totalSeats) * 100) : 0;
  const avgScore =
    allocations.length > 0
      ? Math.round(allocations.reduce((sum, a) => sum + a.matchScore, 0) / allocations.length)
      : 0;

  return {
    totalApplicants,
    allocated,
    waitlisted,
    notAllocated: Math.max(0, notAlloc),
    totalSeats,
    seatUtilization: seatUtil,
    averageMatchScore: avgScore,
    scoreDist: [
      { range: "90-100", count: allocations.filter((a) => a.matchScore >= 90).length },
      { range: "80-89", count: allocations.filter((a) => a.matchScore >= 80 && a.matchScore < 90).length },
      { range: "70-79", count: allocations.filter((a) => a.matchScore >= 70 && a.matchScore < 80).length },
      { range: "<70", count: allocations.filter((a) => a.matchScore < 70).length },
    ],
    note: "Fairness data is informational only. Manual review is recommended for edge cases.",
  };
}
