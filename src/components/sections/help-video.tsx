"use client";

import { useEffect, useRef, useState } from "react";

import { Section } from "@/components/ui/section";
import { SectionTitle } from "@/components/ui/section-title";

export function HelpVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [autoplayFailed, setAutoplayFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let isVisible = false;
    let playRequest = 0;

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;

      if (isVisible) {
        const request = ++playRequest;
        void video.play().catch(() => {
          if (isVisible && request === playRequest) {
            setAutoplayFailed(true);
          }
        });
      } else {
        playRequest += 1;
        video.pause();
      }
    });

    observer.observe(video);

    return () => {
      playRequest += 1;
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <Section id="como-ajudamos" className="scroll-mt-24">
      <SectionTitle title="Entenda de forma simples como podemos te ajudar hoje mesmo" />

      <div className="surface-card relative mx-auto mt-10 aspect-video w-full max-w-5xl overflow-hidden bg-black">
        <video
          ref={videoRef}
          src="/projetos/Fluxo_Direto_Institucional_com_legendas.mp4"
          controls
          muted
          playsInline
          preload="metadata"
          onPlay={() => setAutoplayFailed(false)}
          onError={() => setAutoplayFailed(true)}
          aria-label="Vídeo: entenda como a Fluxo Direto pode ajudar seu negócio"
          className="size-full object-contain"
        />
      </div>
      {autoplayFailed ? (
        <p role="status" className="mt-3 text-center text-sm text-muted-foreground">
          Não foi possível iniciar o vídeo automaticamente. Use os controles para
          reproduzi-lo.
        </p>
      ) : null}
    </Section>
  );
}
