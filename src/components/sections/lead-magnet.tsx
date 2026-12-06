import { ArrowRight, Check, MessageCircle } from "lucide-react";

import { CtaLink } from "@/components/ui/cta-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { whatsappLink } from "@/config/site";

export function LeadMagnet() {
  const message =
    "Olá! Gostaria de solicitar meu diagnóstico gratuito da presença digital da minha empresa.";

  return (
    <Section id="diagnostico" className="scroll-mt-24 pt-0">
      <Reveal className="surface-card relative isolate grid gap-8 overflow-hidden p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_0%_0%,color-mix(in_oklch,var(--brand),transparent_82%),transparent_75%)]"
        />
        <div className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium tracking-wide text-brand-soft uppercase">
            Presente para o seu negócio
          </span>
          <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            Diagnóstico gratuito da sua presença digital
          </h2>
          <p className="max-w-2xl text-pretty text-muted-foreground">
            Descubra como sua empresa aparece no Google, como facilitar o contato pelo
            WhatsApp e quais oportunidades podem melhorar sua presença online.
          </p>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-5">
            {["Perfil no Google", "Canais de contato", "Próximos passos"].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check className="size-4 text-brand" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <CtaLink
          href={whatsappLink(message)}
          size="lg"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-fit"
        >
          <MessageCircle className="size-4" aria-hidden />
          Solicitar diagnóstico
          <ArrowRight className="size-4" aria-hidden />
        </CtaLink>
      </Reveal>
    </Section>
  );
}
