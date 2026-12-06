import Image from "next/image";

import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function Outcomes() {
  return (
    <Section id="resultado" className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_50%_0%,color-mix(in_oklch,var(--brand),transparent_85%),transparent_70%)]"
      />

      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
          Seu negócio já existe.
          <br />
          <span className="text-gradient">Agora faça o digital trabalhar por ele.</span>
        </h2>
      </Reveal>

      <Reveal className="surface-card relative mx-auto mt-12 aspect-[16/9] w-full max-w-5xl overflow-hidden">
        <Image
          src="/projetos/professional-modern-dark-themed-infographic.jpg"
          alt="Presença digital trabalhando a favor do seu negócio"
          fill
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
      </Reveal>
    </Section>
  );
}
