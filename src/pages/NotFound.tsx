import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import TimelineBackground from "@/components/TimelineBackground";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#080d10] px-6 pl-10 md:pl-6">
      <TimelineBackground />
      <div className="relative z-10 glass-card rounded-3xl px-10 py-12 text-center max-w-md w-full">
        <h1 className="mb-3 text-5xl font-bold text-primary">404</h1>
        <p className="mb-6 text-lg text-muted-foreground">Oops! Page not found</p>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
