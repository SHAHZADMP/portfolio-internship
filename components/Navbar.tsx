import { PROFILE } from "@/data/portfolio";

export default function Navbar() {
  return (
    <header className="border-b border-[#E5E4DF] bg-[#F7F6F2]/90 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between text-sm">
        <a href="#home" className="font-semibold tracking-wider text-neutral-900">
          {PROFILE.brandName}
        </a>

        <nav className="hidden sm:flex items-center gap-8 text-neutral-600">
          <a href="#home" className="hover:text-neutral-950 transition">Home</a>
          <a href="#projects" className="hover:text-neutral-950 transition">Projects</a>
          <a href="#about" className="hover:text-neutral-950 transition">About</a>
          <a href="#contact" className="hover:text-neutral-950 transition">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-neutral-800 hover:text-black flex items-center gap-1.5"
          >
            <span>GitHub</span>
          </a>
        <p>|</p>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-neutral-800 hover:text-black flex items-center gap-1.5"
          >
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </header>
  );
}