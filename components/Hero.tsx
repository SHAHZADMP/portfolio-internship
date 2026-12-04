import { PROFILE } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="pt-14 pb-12">
      <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-xl">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.15]">
            Hey, I&apos;m {PROFILE.firstName}.
            <br />
            {PROFILE.headline}
          </h1>

          <p className="mt-4 text-base text-neutral-600 leading-relaxed">
            {PROFILE.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-md bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-md border border-[#DCDAD3] bg-white text-neutral-800 text-sm font-medium hover:bg-neutral-50 transition"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start md:items-center gap-3 shrink-0">
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border border-[#DCDAD3] bg-neutral-200 flex items-center justify-center">
            {<img src="/avatar.jpeg" alt={PROFILE.firstName} className="w-full h-full object-cover" />}
            <span className=" font-semibold text-neutral-500">
              {PROFILE.firstName[1]}
            </span>
          </div>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E5E4DF] bg-white text-xs text-neutral-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {PROFILE.status}
          </span>
        </div>
      </div>
    </section>
  );
}