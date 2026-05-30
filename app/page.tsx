import { AmbientLayer } from "@/components/world/AmbientLayer";
import { WelcomeFarm } from "@/components/world/WelcomeFarm";
import { SkillFields } from "@/components/world/SkillFields";
import { ProjectForest } from "@/components/world/ProjectForest";
import { QuestBoard } from "@/components/world/QuestBoard";
import { AchievementMountains } from "@/components/world/AchievementMountains";
import { OpenSourceLake } from "@/components/world/OpenSourceLake";
import { ContactCampfire } from "@/components/world/ContactCampfire";
import { WorldNav } from "@/components/world/WorldNav";
import { RecruiterMode } from "@/components/RecruiterMode";
import { EasterEggs } from "@/components/EasterEggs";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-cream-200 text-earth-900">
      <AmbientLayer />
      <div className="relative z-10">
        <WelcomeFarm />
        <SkillFields />
        <ProjectForest />
        <QuestBoard />
        <AchievementMountains />
        <OpenSourceLake />
        <ContactCampfire />
      </div>
      <WorldNav />
      <RecruiterMode />
      <EasterEggs />
    </main>
  );
}
