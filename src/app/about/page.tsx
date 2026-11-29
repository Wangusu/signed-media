import type { Metadata } from "next";
import TeamSlider from "../../components/team-slider";
import { teamMembers } from "../../data/team";

export const metadata: Metadata = {
  title: "About Us | SIGNED MEDIA",
  description: "Meet the team behind SIGNED MEDIA.",
};

export default function AboutPage() {
  return <TeamSlider members={teamMembers} />;
}
