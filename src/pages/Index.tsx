import { useRef, useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WorkSection from "@/components/WorkSection";
import SkillsSection from "@/components/SkillsSection";
import Footer from "@/components/Footer";
import TimelineBackground, {
  type TimelineActiveChapter,
} from "@/components/TimelineBackground";

const Index = () => {
  const timecodeRef = useRef<HTMLSpanElement>(null);
  const [activeChapter, setActiveChapter] = useState<TimelineActiveChapter>({
    id: "home",
    label: "01 HERO",
    short: "HERO",
  });

  return (
    <div className="relative min-h-screen bg-[#080d10] text-foreground">
      <TimelineBackground
        timecodeElRef={timecodeRef}
        onActiveChapterChange={setActiveChapter}
      />
      <div className="relative z-10">
        <Header timecodeRef={timecodeRef} activeChapter={activeChapter} />
        <main className="pl-7 md:pl-0">
          <HeroSection />
          <AboutSection />
          <WorkSection />
          <SkillsSection />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
