import { useState, type RefObject } from "react";
import { Menu, Play, X } from "lucide-react";
import VideoDialog from "./VideoDialog";
import { showreel } from "@/data/portfolio";

interface HeaderProps {
  timecodeRef?: RefObject<HTMLSpanElement>;
  activeChapter?: { id: string; label: string };
}

const Header = ({ timecodeRef, activeChapter }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#work" },
    { name: "Skills", href: "#skills" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-bar border-b transition-colors duration-300">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#home");
            }}
            className="text-xl sm:text-2xl font-bold text-foreground hover:text-primary transition-colors shrink-0"
          >
            EDITOR<span className="text-primary">SB</span>
          </a>

          {/* Live Scroll-Synced SMPTE Timecode Pill */}
          <div
            className="hidden sm:inline-flex items-center gap-2 glass-card rounded-full px-3 py-1 text-xs font-mono tabular-nums"
            title="Live 24fps SMPTE timecode synced to scroll position"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot" aria-hidden="true" />
            <span ref={timecodeRef} className="text-foreground">
              00:00:00:00
            </span>
            <span className="text-muted-foreground/60" aria-hidden="true">
              |
            </span>
            <span className="text-secondary tracking-wider">
              {activeChapter?.label ?? "01 HERO"}
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7 shrink-0">
            {navItems.map((item) => {
              const isActive = activeChapter?.id === item.href.slice(1);
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className={`transition-colors font-medium ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            <VideoDialog video={showreel}>
              <button
                type="button"
                className="showreel-cta relative overflow-hidden inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080d10]"
              >
                <Play size={12} fill="currentColor" aria-hidden="true" />
                <span className="relative z-10">Showreel</span>
              </button>
            </VideoDialog>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2.5 shrink-0">
            <VideoDialog video={showreel}>
              <button
                type="button"
                className="showreel-cta relative overflow-hidden inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080d10]"
              >
                <Play size={12} fill="currentColor" aria-hidden="true" />
                <span className="relative z-10">Showreel</span>
              </button>
            </VideoDialog>
            <button
              type="button"
              className="text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden glass-card rounded-2xl p-4 mt-3">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => {
                const isActive = activeChapter?.id === item.href.slice(1);
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => scrollToSection(item.href)}
                    className={`transition-colors font-medium text-left py-1 ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
