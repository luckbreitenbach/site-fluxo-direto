import { ProjectCard } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import { SectionTitle } from "@/components/ui/section-title";
import { projects } from "@/config/content";

export function Projects() {
  return (
    <Section id="projetos" className="scroll-mt-24">
      <SectionTitle
        eyebrow="Projetos"
        title="Trabalhos que colocam ideias em movimento."
        description="Envie os dois vídeos e a imagem para completar esta seção."
      />

      <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} delay={index * 0.05} />
        ))}
      </ul>
    </Section>
  );
}
