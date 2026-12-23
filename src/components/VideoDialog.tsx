import { useState, type ReactElement } from "react";
import { ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { PortfolioVideo } from "@/data/portfolio";

const VideoDialog = ({ video, children }: { video: PortfolioVideo; children: ReactElement }) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="w-[calc(100%_-_2rem)] max-w-4xl max-h-[90dvh] overflow-y-auto p-0 rounded-2xl glass-bar border border-white/15 text-foreground">
        <div className="px-6 pt-6 pr-12">
          <DialogTitle>{video.title}</DialogTitle>
          <DialogDescription className="sr-only">Video by Sahil Bhanushali.</DialogDescription>
        </div>
        {open && (
          <iframe
            src={`https://drive.google.com/file/d/${video.id}/preview`}
            title={video.title}
            className="aspect-video w-full border-0 bg-black"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        )}
        <a href={video.url} target="_blank" rel="noopener noreferrer" className="mx-6 mb-6 inline-flex items-center gap-2 text-sm text-foreground underline underline-offset-4">
          Open video in Google Drive <ExternalLink size={14} aria-hidden="true" />
        </a>
      </DialogContent>
    </Dialog>
  );
};

export default VideoDialog;
