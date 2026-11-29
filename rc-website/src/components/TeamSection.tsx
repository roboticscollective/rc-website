import Image from "next/image";
import { leadership } from "@/lib/team";
import { JOIN_FORM_URL } from "@/lib/links";
import type { Dictionary } from "@/i18n/dictionaries";


/**
 * Compact contact-sheet grid. Scales from a handful of people to the whole
 * club: add members to `leadership` (or a fuller list) in `lib/team.ts`.
 */
export const TeamSection = ({ t }: { t: Dictionary["team"] }) => {
  return (
    <section id="team" className="bg-light text-dark">
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-28">
        <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#666] sm:text-xs">
          {t.eyebrow}
        </p>

        <ul className="grid grid-cols-3 gap-x-2 gap-y-6 sm:gap-x-3 lg:grid-cols-6">
          {leadership.map((m) => (
            <li key={m.name} className="group">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-mid">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  sizes="(min-width: 1024px) 16vw, 33vw"
                  className="object-cover grayscale transition duration-300 group-hover:grayscale-0"
                />
              </div>
              <p className="mt-3 text-sm font-semibold leading-tight sm:text-base">{m.name}</p>
              <div className="mt-1 flex items-center gap-1.5">
                <p className="font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-[#666] sm:text-[11px]">
                  {t.roles[m.role] ?? m.role}
                </p>
                {m.linkedin && (
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} – LinkedIn`}
                    className="text-[#666] transition-colors hover:text-brand"
                  >
                    <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5" fill="currentColor" viewBox="0 0 50 50" aria-hidden="true">
                      <path d="M41,4H9C6.24,4,4,6.24,4,9v32c0,2.76,2.24,5,5,5h32c2.76,0,5-2.24,5-5V9C46,6.24,43.76,4,41,4z M17,20v19h-6V20H17z M11,14.47c0-1.4,1.2-2.47,3-2.47s2.93,1.07,3,2.47c0,1.4-1.12,2.53-3,2.53C12.2,17,11,15.87,11,14.47z M39,39h-6c0,0,0-9.26,0-10 c0-2-1-4-3.5-4.04h-0.08C27,24.96,26,27.02,26,29c0,0.91,0,10,0,10h-6V20h6v2.56c0,0,1.93-2.56,5.81-2.56 c3.97,0,7.19,2.73,7.19,8.26V39z" />
                    </svg>
                  </a>
                )}
              </div>
            </li>
          ))}

          {/* These are only the leads — the collective is much bigger. */}
          <li>
            <a
              href={JOIN_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-dark/20 text-4xl font-light text-dark/40 transition-colors group-hover:border-brand group-hover:text-brand sm:text-5xl">
                +
              </div>
              <p className="mt-3 text-sm font-semibold leading-tight sm:text-base">{t.manyMore}</p>
              <p className="mt-1 font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-[#666] transition-colors group-hover:text-brand sm:text-[11px]">
                {t.joinTeam}
              </p>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default TeamSection;
