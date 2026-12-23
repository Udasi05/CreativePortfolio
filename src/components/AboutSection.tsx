import { Film, Award } from "lucide-react";
import { Reveal } from "./ui/Reveal";

const stats = [
  { icon: Film, value: "250+", label: "Projects Completed", accent: "text-primary" },
  { icon: Award, value: "2+", label: "Years of Experience", accent: "text-secondary" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Text Content */}
          <Reveal>
            <div className="glass-card glass-card-hover rounded-3xl p-7 md:p-9">
              <p className="text-primary font-medium tracking-widest uppercase text-xs md:text-sm mb-4">
                About Me
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Passionate About Bringing Stories to Life
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I’m Sahil Bhanushali, a video editor with over two years of experience
                  and a passion for filmmaking. I enjoy exploring how visuals, pacing,
                  and sound come together to tell a story. I’m a curious, adaptable
                  learner who welcomes feedback and enjoys building new skills with
                  every edit, from short films to everyday creative experiments.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={0.1 + index * 0.1}>
                <div className="glass-card glass-card-hover p-6 md:p-8 group rounded-2xl h-full">
                  <stat.icon
                    className={`w-10 h-10 ${stat.accent} mb-4 group-hover:scale-110 transition-transform`}
                  />
                  <p className="text-3xl font-bold text-foreground mb-1">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
