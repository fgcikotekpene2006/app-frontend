import { projects } from "../data/data";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <div className="mb-5">
        <h2 className="text-royal text-xs font-semibold tracking-widest">
          PROJECTS
        </h2>

        <p className="text-ink-soft mt-2 text-sm">
          Work we're doing together to give back to our school and community.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}