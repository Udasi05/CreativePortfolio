import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import TimelineBackground from "@/components/TimelineBackground";

const PrivacyPolicy = () => (
  <div className="relative min-h-screen bg-[#080d10] text-foreground py-16 px-6 pl-10 md:pl-6">
    <TimelineBackground />
    <div className="relative z-10 container mx-auto max-w-4xl">
      <div className="glass-card rounded-3xl p-7 md:p-10">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-primary via-teal-200 to-secondary">
          Privacy Policy
        </h1>
        <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
          <p>EditorSB is Sahil Bhanushali’s personal video editing portfolio.</p>
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact links</h2>
            <p>Email and Instagram links open the corresponding services. This website has no contact form or booking calendar. Information you choose to share through email or Instagram is handled through those services.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">External content and analytics</h2>
            <p>Project thumbnails and video players load from Google Drive. The website also uses Google Fonts, Vercel Analytics, and Vercel Speed Insights. These services receive requests when their content or tools load and operate under their own privacy policies.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Information</h2>
            <p>For questions about this website, contact:</p>
            <a href="mailto:sahilbhanushali72005@gmail.com" className="break-words text-primary hover:underline">sahilbhanushali72005@gmail.com</a>
          </section>
        </div>
      </div>
    </div>
  </div>
);

export default PrivacyPolicy;
