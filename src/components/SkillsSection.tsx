import {
  Palette,
  Film,
  Sparkles,
  Volume2,
  Wand2,
  MonitorPlay,
  Camera,
  Layers
} from "lucide-react";
import { Reveal } from "./ui/Reveal";

const skills = [
  {
    icon: Palette,
    title: "Video Editing",
    description: "Short-form and long-form editing with clear pacing and structure.",
  },
  {
    icon: Film,
    title: "Color Grading",
    description: "Color correction, shot matching, and consistent visual tone.",
  },
  {
    icon: Sparkles,
    title: "Motion Graphics",
    description: "Animated titles, typography, and supporting visual elements.",
  },
  {
    icon: Volume2,
    title: "Audio Cleanup & Sound Design",
    description: "Dialogue cleanup, audio mixing, and music synchronization.",
  },
  {
    icon: Wand2,
    title: "Talking-head Editing",
    description: "Dialogue-led edits with B-roll, captions, and smooth transitions.",
  },
  {
    icon: MonitorPlay,
    title: "Compositing",
    description: "Layering, masking, and integrating visual elements.",
  },
  {
    icon: Camera,
    title: "Video Formats & Export",
    description: "Aspect ratios, captions, and export settings for different platforms.",
  },
  {
    icon: Layers,
    title: "Visual Storytelling",
    description: "Shot selection and sequencing to build a clear narrative.",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-transparent">
      <div className="container mx-auto px-6">
        <Reveal className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest uppercase text-xs md:text-sm mb-4">
            Expertise
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Skills & Knowledge
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Practical skills in video editing, storytelling, and post-production.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const isAmber = index % 2 === 1;
            return (
              <Reveal key={skill.title} delay={Math.min(index * 0.05, 0.35)}>
                <div className="glass-card glass-card-hover p-6 group hover:-translate-y-1 rounded-2xl h-full">
                  <div
                    className={`w-14 h-14 flex items-center justify-center mb-5 transition-colors rounded-2xl ${
                      isAmber
                        ? "bg-secondary/15 text-secondary group-hover:bg-secondary/25"
                        : "bg-primary/15 text-primary group-hover:bg-primary/25"
                    }`}
                  >
                    <skill.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {skill.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
