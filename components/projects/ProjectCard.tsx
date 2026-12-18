import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col justify-between h-full rounded-xl border border-border bg-[#1F1F1F] hover:border-[#DC143C] transition-all p-6 md:p-8"
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          <Badge variant="accent">{project.category}</Badge>
          <span className="text-xs font-mono text-[#DC143C]">
            {project.year}
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white group-hover:text-[#0C7A3F] transition-colors">
          {project.name}
        </h3>

        <p className="mt-3 text-sm text-[#B3B3B3] text-pretty leading-relaxed">
          {project.summary}
        </p>

        {project.stack.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono text-[#0C7A3F] bg-[#0C7A3F]/10 px-2 py-1 rounded border border-[#0C7A3F]/30"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 5 && (
              <span className="text-xs font-mono text-[#B3B3B3] px-2 py-1">
                +{project.stack.length - 5}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-border flex items-center gap-2 text-sm font-medium text-[#0C7A3F] group-hover:text-[#DC143C] transition-colors">
        <span>Ver Projeto</span>
        <ArrowUpRight
          size={14}
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </Link>
  );
}
