import { Hero } from "@/features/hero/hero";
import { ApproveSection } from "@/features/sections/approve-section";
import { PlanSection, ActSection, AuditSection, ScenariosSection, LaunchStrip } from "@/features/sections/home-sections";

export default function Home() {
  return (
    <>
      <Hero />
      <PlanSection />
      <ActSection />
      <ApproveSection />
      <AuditSection />
      <ScenariosSection />
      <LaunchStrip />
    </>
  );
}
