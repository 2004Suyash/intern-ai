import { Location } from "../../src/models/Location";
import { Rule } from "../../src/models/Rule";
import { Sector } from "../../src/models/Sector";
import { Skill } from "../../src/models/Skill";
import { LOCATIONS_DATA, SECTORS_DATA, SKILLS_DATA } from "../data/seedConstants";

export async function seedReferenceData(): Promise<void> {
  await Skill.insertMany(SKILLS_DATA.map((s) => ({ ...s, isActive: true })));
  console.log(`✅ Seeded ${SKILLS_DATA.length} skills`);

  await Sector.insertMany(SECTORS_DATA.map((name) => ({ name, isActive: true })));
  console.log(`✅ Seeded ${SECTORS_DATA.length} sectors`);

  await Location.insertMany(LOCATIONS_DATA.map((loc) => ({ ...loc, isActive: true })));
  console.log(`✅ Seeded ${LOCATIONS_DATA.length} locations`);

  await Rule.insertMany([
    {
      name: "Default Matching Rule",
      type: "matching",
      isActive: true,
      weights: { skillMatch: 40, qualification: 20, location: 15, interest: 15, experience: 10 },
      eligibilityCriteria: {
        minimumCGPA: 6.0,
        minimumSkills: 2,
        requireResume: false,
        requireVerification: false,
        allowedBranches: [],
      },
      constraints: [
        { id: "c1", label: "Maximum applications per student", value: 10, isEnabled: true },
        { id: "c2", label: "Minimum match score to show", value: 40, isEnabled: true },
        { id: "c3", label: "Maximum seats per allocation run", value: 1000, isEnabled: true },
      ],
    },
    {
      name: "Default Allocation Rule",
      type: "allocation",
      isActive: true,
      weights: { skillMatch: 35, qualification: 20, location: 15, interest: 15, experience: 15 },
      eligibilityCriteria: {
        minimumCGPA: 6.0,
        minimumSkills: 2,
        requireResume: false,
        requireVerification: false,
        allowedBranches: [],
      },
      constraints: [],
    },
    {
      name: "Default Eligibility Rule",
      type: "eligibility",
      isActive: true,
      weights: { skillMatch: 40, qualification: 20, location: 15, interest: 15, experience: 10 },
      eligibilityCriteria: {
        minimumCGPA: 6.0,
        minimumSkills: 1,
        requireResume: false,
        requireVerification: false,
        allowedBranches: [],
      },
      constraints: [],
    },
  ]);
  console.log("✅ Seeded default rules");
}
