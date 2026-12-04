"use client";

import { useState } from "react";
import { EXPERIENCE, PROFILE } from "@/data/portfolio";

export default function FooterSection() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section id="about" className="pt-8 pb-20 border-t border-[#E5E4DF] mt-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Column 1: About */}
        <div>
          <h2 className="text-base font-semibold text-neutral-900 mb-3">
            About
          </h2>
          <p className="text-xs text-neutral-600 leading-relaxed">
            {PROFILE.about}
          </p>
        </div>

        {/* Column 2: Experience Timeline */}
        <div>
          <h2 className="text-base font-semibold text-neutral-900 mb-3">
            Experience
          </h2>
          <ul className="space-y-4 border-l border-[#DCDAD3] pl-4 ml-1">
            {EXPERIENCE.map((item) => (
              <li key={item.id} className="relative">
                <span className="w-2 h-2 rounded-full bg-neutral-400 absolute -left-[20.5px] top-1.5" />
                <p className="text-xs font-semibold text-neutral-900">
                  {item.role}
                </p>
                <p className="text-[11px] text-neutral-500 mt-0.5">
                  {item.organization} · {item.period}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div id="contact">
          <h2 className="text-base font-semibold text-neutral-900 mb-3">
            Contact
          </h2>
          <p className="text-xl font-bold text-neutral-900 leading-snug">
            Let&apos;s build something useful.
          </p>

          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="mt-4 w-full py-2.5 px-4 rounded-md bg-neutral-900 text-white text-xs font-medium hover:bg-neutral-800 transition cursor-pointer"
          >
            {showForm ? "Close Form" : "✉ Contact"}
          </button>

          {showForm && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Next step: connect this form to POST /api/contact!");
              }}
              className="mt-3 space-y-2"
            >
              <input
                type="text"
                required
                placeholder="Your name"
                className="w-full px-3 py-2 text-xs rounded border border-[#DCDAD3] bg-white"
              />
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full px-3 py-2 text-xs rounded border border-[#DCDAD3] bg-white"
              />
              <textarea
                required
                rows={3}
                placeholder="Your message"
                className="w-full px-3 py-2 text-xs rounded border border-[#DCDAD3] bg-white"
              />
              <button
                type="submit"
                className="w-full py-2 rounded bg-neutral-800 text-white text-xs font-medium hover:bg-black cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}

          <div className="flex items-center gap-4">
            <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-xs font-medium text-neutral-700 hover:text-black flex items-center gap-1.5"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-xs font-medium text-neutral-700 hover:text-black flex items-center gap-1.5"
          >
            LinkedIn
          </a>
          </div>
        </div>
      </div>
    </section>
  );
}