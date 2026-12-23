import { useState } from "react";
import { motion } from "motion/react";
import { Film, Play, Clapperboard, Shirt, Mic, Smartphone } from "lucide-react";
import { portfolioCategories, type PortfolioVideo } from "@/data/portfolio";
import VideoDialog from "./VideoDialog";
import { Reveal } from "./ui/Reveal";

const categoryIcons = { "talking-head": Mic, "reel-edits": Smartphone, "short-movies": Clapperboard, fashion: Shirt };

const ProjectCard = ({ project }: { project: PortfolioVideo }) => {
  const [thumbnailFailed, setThumbnailFailed] = useState(false);

  return (
    <VideoDialog video={project}>
      <button
        type="button"
        aria-label={`Watch ${project.title}`}
        className="group w-full overflow-hidden glass-card glass-card-hover rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080d10]"
      >
        <div className="relative aspect-video overflow-hidden bg-white/5">
          <div className="absolute inset-0 flex items-center justify-center text-secondary" aria-hidden="true">
            <Film size={36} />
          </div>
          {!thumbnailFailed && (
            <img
              src={`https://drive.google.com/thumbnail?id=${project.id}&sz=w640`}
              alt=""
              loading="lazy"
              onError={() => setThumbnailFailed(true)}
              className="relative h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_20px_rgba(45,212,191,0.35)] group-hover:scale-110 transition-transform">
              <Play size={17} fill="currentColor" aria-hidden="true" />
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-sm font-semibold text-foreground leading-relaxed">{project.title}</h3>
        </div>
      </button>
    </VideoDialog>
  );
};

const WorkSection = () => {
  const [activeCategory, setActiveCategory] = useState(portfolioCategories[0].id);
  const category = portfolioCategories.find((item) => item.id === activeCategory)!;

  return (
    <section id="work" className="py-24 bg-transparent">
      <div className="container mx-auto px-6">
        <Reveal className="text-center mb-12">
          <p className="text-primary font-medium tracking-widest uppercase text-xs md:text-sm mb-4">Selected Work</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Portfolio</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore my work across talking-head videos, reels, short movies, and fashion.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-10" role="group" aria-label="Portfolio categories">
            {portfolioCategories.map((item) => {
              const Icon = categoryIcons[item.id as keyof typeof categoryIcons];
              const isActive = activeCategory === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  aria-pressed={isActive}
                  aria-controls="portfolio-projects"
                  onClick={() => setActiveCategory(item.id)}
                  className={`flex items-center justify-center gap-3 rounded-2xl px-4 py-5 text-sm font-medium glass-card glass-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080d10] ${
                    isActive
                      ? "border-primary/70 bg-primary/15 text-foreground shadow-[0_0_22px_rgba(45,212,191,0.16)]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon size={20} className={`shrink-0 ${isActive ? "text-primary" : "text-primary/80"}`} aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div id="portfolio-projects" aria-labelledby="portfolio-category-title">
          <h3 id="portfolio-category-title" className="text-lg font-semibold text-foreground mb-5" aria-live="polite">
            {category.label}
          </h3>
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {category.videos.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
