import { TECH_STACK } from "@/data/portfolio";

export default function TechStack() {
  return (
    <section className="py-6">
      <h2 className="text-base font-semibold text-neutral-900 mb-3">
        Tech stack
      </h2>
      <div className="flex flex-wrap gap-2.5">
        {TECH_STACK.map((tech) => (
          <span
            key={tech}
            className="px-3.5 py-1.5 rounded-md border border-[#E5E4DF] bg-white text-xs font-medium text-neutral-700 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}