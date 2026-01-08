import { getProfile, getExperience, getSkills, getEducation, getCertifications } from "@/lib/api";
import HomeClient from "./HomeClient";

export default async function Page() {
  const profile = await getProfile();
  const experiences = await getExperience();
  const skills = await getSkills();
  const education = await getEducation();
  const certifications = await getCertifications();

  return <HomeClient profile={profile} experiences={experiences} skills={skills} education={education} certifications={certifications} />;
}
