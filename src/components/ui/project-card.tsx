import Image from "next/image";
import { ImageIcon, Play } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import type { Project } from "@/config/content";

export function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  return (
    <Reveal
      as="li"
      delay={delay}
      className="surface-card flex h-full flex-col overflow-hidden"
    >
      <div
        className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-white/10 bg-[linear-gradient(135deg,color-mix(in_oklch,var(--brand),transparent_86%),transparent_60%)]"
      >
        {project.src ? (
          project.mediaType === "video" ? (
            <video
              src={project.src}
              controls
              preload="metadata"
              className="size-full object-cover"
              aria-label={project.name}
            />
          ) : (
            <Image
              src={project.src}
              alt={project.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
          )
        ) : (
          <div className="flex flex-col items-center gap-3 text-center text-muted-foreground">
            {project.mediaType === "video" ? (
              <Play className="size-8 text-brand-soft" aria-hidden />
            ) : (
              <ImageIcon className="size-8 text-brand-soft" aria-hidden />
            )}
            <span className="text-sm">
              Envie o arquivo para adicionar {project.mediaType === "video" ? "o vídeo" : "a imagem"}.
            </span>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold">{project.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
      </div>
    </Reveal>
  );
}
