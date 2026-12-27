import { Project } from "../types";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="border-line rounded-xl border p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-ink text-sm font-semibold">
          {project.title}
        </h3>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
            project.status === "Done"
              ? "bg-green-500/10 text-green-600"
              : "bg-yellow-500/10 text-yellow-600"
          }`}
        >
          {project.status}
        </span>
      </div>

      <p className="text-ink-soft mt-2 text-sm">
        {project.description}
      </p>

      <div className="bg-line mt-4 h-2 overflow-hidden rounded-full">
        <div
          className="bg-royal h-full rounded-full transition-all"
          style={{ width: `${project.progress}%` }}
        />
      </div>

      <p className="text-ink-soft mt-2 text-right text-xs">
        {project.progress}% complete
      </p>
    </article>
  );
}