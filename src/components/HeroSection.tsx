import { Button } from "@/components/ui/button";
import { Play, ChevronDown, Clapperboard, Music, Sparkles, Paintbrush } from "lucide-react";
import VideoDialog from "./VideoDialog";
import { showreel } from "@/data/portfolio";
import heroProfile from "@/assets/photo.jpg";
import { FloatingBadge } from "./ui/FloatingBadge";
import { CountUp } from "./ui/CountUp";
import { Reveal } from "./ui/Reveal";

const specialtyBadges = [
  {
    text: "Video Editor",
    icon: Clapperboard,
    iconWrap: "bg-primary/20 text-primary",
    desktopClass: "hidden md:flex top-14 -left-14 lg:-left-20",
    delay: 0.1,
  },
  {
    text: "Color Grading",
    icon: Paintbrush,
    iconWrap: "bg-amber-400/20 text-amber-300",
    desktopClass: "hidden md:flex top-6 -right-12 lg:-right-16",
    delay: 0.2,
  },
  {
    text: "Motion Graphics",
    icon: Sparkles,
    iconWrap: "bg-secondary/20 text-secondary",
    desktopClass: "hidden md:flex bottom-10 -left-14 lg:-left-20",
    delay: 0.3,
  },
  {
    text: "Sound Design",
    icon: Music,
    iconWrap: "bg-teal-400/20 text-teal-300",
    desktopClass: "hidden md:flex bottom-24 -right-12 lg:-right-16",
    delay: 0.5,
  },
] as const;

const HeroSection = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-transparent pt-28 pb-20 lg:py-0"
    >
      {/* Subtle transparent ambient studio glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-6">

          {/* Left Content - Text */}
          <Reveal className="w-full lg:w-1/2 text-center lg:text-left space-y-8">
            <div>
              <h2 className="text-primary font-semibold tracking-widest uppercase text-xs md:text-sm mb-3">
                Video Editor
              </h2>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                Crafting Stories Through <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-teal-200 to-secondary">
                  Visual Excellence
                </span>
              </h1>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <div className="glass-card glass-card-hover rounded-2xl px-5 py-3.5 text-center lg:text-left">
                <p className="text-3xl font-bold text-primary">
                  <CountUp to={250} suffix="+" />
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">Projects Completed</p>
              </div>
              <div className="glass-card glass-card-hover rounded-2xl px-5 py-3.5 text-center lg:text-left">
                <p className="text-3xl font-bold text-primary">
                  <CountUp to={2} suffix="+" />
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">Years of Experience</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <VideoDialog video={showreel}>
                <button
                  type="button"
                  className="showreel-cta relative overflow-hidden inline-flex items-center justify-center gap-2.5 h-12 rounded-xl font-semibold text-sm min-w-[205px] px-7 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080d10]"
                >
                  <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#080d10]/15 shrink-0">
                    <span
                      className="play-ripple absolute inset-0 rounded-full border border-[#080d10]/40 pointer-events-none"
                      aria-hidden="true"
                    />
                    <Play size={14} fill="currentColor" className="translate-x-[1px]" aria-hidden="true" />
                  </span>
                  <span className="relative z-10 tracking-wide">Watch Showreel</span>
                </button>
              </VideoDialog>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => scrollToSection("#work")}
                className="group h-12 min-w-[170px] rounded-xl glass-card glass-card-hover text-foreground hover:text-primary hover:bg-white/10 border-white/15"
              >
                View My Work
              </Button>
            </div>
          </Reveal>

          {/* Right Content - Image & Badges */}
          <Reveal delay={0.14} className="w-full lg:w-1/2 relative flex flex-col items-center lg:items-end">
            <div className="relative w-[260px] h-[290px] sm:w-[310px] sm:h-[340px] md:w-[440px] md:h-[440px] lg:w-[490px] lg:h-[490px]">
              {/* Main Image Container */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/25 to-secondary/20 rounded-[2rem] transform rotate-3 scale-105 blur-[1px]" />
              <div className="absolute inset-0 bg-[#080d10]/40 backdrop-blur-sm rounded-[2rem] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-white/20">
                <img
                  src={heroProfile}
                  alt="Sahil Bhanushali"
                  className="w-full h-full object-cover object-top"
                  fetchPriority="high"
                />
              </div>

              {/* Desktop Floating Badges (positioned at outer edges away from portrait) */}
              {specialtyBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <FloatingBadge
                    key={badge.text}
                    icon={
                      <div className={`p-2 rounded-full ${badge.iconWrap}`}>
                        <Icon size={18} />
                      </div>
                    }
                    text={badge.text}
                    className={badge.desktopClass}
                    delay={badge.delay}
                  />
                );
              })}
            </div>

            {/* Mobile-only 2x2 Frosted Badge Grid below portrait */}
            <div className="grid grid-cols-2 gap-2.5 w-full max-w-[320px] mt-6 md:hidden">
              {specialtyBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.text}
                    className="glass-card rounded-xl px-3 py-2.5 flex items-center gap-2 min-w-0"
                  >
                    <div className={`p-1.5 rounded-full shrink-0 ${badge.iconWrap}`}>
                      <Icon size={15} aria-hidden="true" />
                    </div>
                    <span className="font-semibold text-xs text-foreground leading-tight">
                      {badge.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>

        </div>

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={() => scrollToSection("#about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce hidden lg:block"
          aria-label="Scroll down"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
