import { PROJECTS } from "@/data/portfolio";

export default function ProjectsGrid() {
  return (
    <section id="projects" className="py-10">
      <h2 className="text-base font-semibold text-neutral-900 mb-4">
        Featured projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="rounded-xl border border-[#E5E4DF] bg-white p-4 flex flex-col justify-between hover:border-neutral-300 transition"
          >
            <div>
              {/* Minimalist preview placeholder matching the template */}
              <div className="h-36 rounded-lg bg-[#F3F2EE] border border-[#EAE9E4] mb-4 p-3 flex flex-col justify-between">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-neutral-300" />
                  <span className="w-2 h-2 rounded-full bg-neutral-300" />
                  <span className="w-2 h-2 rounded-full bg-neutral-300" />
                </div>
                <p className="text-xs text-neutral-500 line-clamp-2">
                  {project.description}
                </p>
              </div>

              <h3 className="text-xs font-bold tracking-wide text-neutral-900 uppercase">
                {project.title}
              </h3>

              <div className="mt-2 inline-block px-2 py-0.5 rounded bg-[#F5F4F0] text-[11px] text-neutral-600">
                {project.tags.join(" · ")}
              </div>
            </div>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-neutral-800 hover:text-black"
            >
              View Project <span>↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}