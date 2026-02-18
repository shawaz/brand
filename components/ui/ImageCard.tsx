import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageCardProps {
  title: string;
  imageSrc?: string;
  className?: string;
  onClick?: () => void;
}

export function ImageCard({ title, imageSrc, className, onClick }: ImageCardProps) {
  return (
    <div 
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl bg-card border border-border transition-all hover:bg-accent/50 cursor-pointer shadow-sm",
        className
      )}
      onClick={onClick}
    >
      <div className="relative h-24 w-full overflow-hidden bg-muted">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted/80" />
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium text-foreground group-hover:text-primary truncate transition-colors">
          {title}
        </h3>
      </div>
    </div>
  );
}
