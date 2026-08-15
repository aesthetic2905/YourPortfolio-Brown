import { projects } from "../data/projects";
import { useFadeIn } from "../hooks/useFadeIn";
import SectionHeading from "./SectionHeading";

function ProjectBlock({ project }) {
  return (
    <article className="project-card group">
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex items-center justify-center w-16 h-16 rounded-full border-2 border-accent-pink/30 bg-background/50 transition-all group-hover:border-accent-pink group-hover:shadow-glow">
          <span className="font-serif text-2xl text-text-light">
            {project.number}
          </span>
        </div>
        <span
          className="text-accent-pink text-sm transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        >
          ▶
        </span>
      </div>

      <h3 className="font-serif text-2xl md:text-3xl text-text-light mb-4 group-hover:text-accent-pink/90 transition-colors">
        {project.title}
      </h3>
      <p className="text-text-muted leading-relaxed mb-6">
        {project.description}
      </p>

      <div className="space-y-5 text-sm">
        <div className="p-4 rounded-xl bg-background/40 border border-white/5">
          <p className="font-bold text-text-light mb-2">Work Samples:</p>
          <ul className="flex flex-col space-y-2">
            {project.workSamples.map((sample) => (
              <li
                key={sample}
                className="skill-pill block w-full text-text-muted text-sm leading-snug"
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-green/70 mr-2 align-middle" />
                {sample}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-bold text-text-light mb-1">Evaluation Areas:</p>
          <p className="text-text-muted leading-relaxed">
            {project.evaluationAreas}
          </p>
        </div>

        <div className="p-4 rounded-xl border-l-2 border-accent-green/50 bg-accent-green/5">
          <p className="font-bold text-text-light mb-1">What I demonstrated:</p>
          <p className="text-text-muted leading-relaxed">
            {project.demonstrated}
          </p>
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-accent-pink underline underline-offset-4 decoration-accent-pink/40 hover:decoration-accent-pink transition-all hover:gap-3"
        >
          → View Project
        </a>
      </div>
    </article>
  );
}

function Projects() {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-20 px-6 transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading>Self-Assessed Projects</SectionHeading>

        <p className="text-text-muted leading-relaxed mb-12 p-5 rounded-xl border border-white/5 bg-surface/30 italic">
          A collection of independent annotation and LLM evaluation exercises
          designed to demonstrate practical understanding of AI data quality,
          structured annotation, and evaluation methodology.
        </p>

        <div className="space-y-8">
          {projects.map((project) => (
            <ProjectBlock key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
