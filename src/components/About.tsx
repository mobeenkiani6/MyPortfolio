import { GraduationCap, Languages } from 'lucide-react';
import { education, profile, skills, spoken } from '../data';
import { Reveal } from './fx';
import portrait from './profile.jpeg';

export default function About() {
  return (
    <section id="about" className="page py-28 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal>
          <div className="relative mx-auto max-w-[420px] lg:mx-0">
            <div aria-hidden="true" className="absolute -inset-3 -z-10 rotate-[-4deg] rounded-[36px] bg-amber" />
            <img
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[32px] object-cover object-[50%_30%]"
            />
            <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl border border-line bg-surface/90 p-4 backdrop-blur">
              <GraduationCap size={22} strokeWidth={1.5} className="shrink-0 text-amber" />
              <p className="text-[15px] leading-snug">
                BS Computer Science
                <span className="block text-fg-2">Institute of Space Technology</span>
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="section-title">A bit about me</h2>
            <div className="mt-8 max-w-prose space-y-5 text-[18px] text-fg-2">
              <p>
                I'm a computer science student in Islamabad who started freelancing in 2023 and never stopped.
                Most of my work is full stack: React or Next.js in front, Node, Express, NestJS or FastAPI
                behind, and MongoDB or PostgreSQL underneath.
              </p>
              <p>
                I like problems that live in the real world: a kitchen that needs orders on screen the second
                they're placed, a shop counter that can't afford a slow checkout, or an AI pipeline that has to
                turn messy news into records someone can trust. The interesting part is always the boring part
                done right.
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-12">
            <h3 className="font-display text-[24px] font-extrabold tracking-[-0.01em]">Toolbox</h3>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-3 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-center">
                  <dt className="text-[15px] text-muted">{s.group}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <span
                        key={it}
                        className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-[14px] text-fg transition-colors hover:border-amber/50 hover:text-amber"
                      >
                        {it}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="mt-12 grid gap-10 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div>
              <h3 className="font-display text-[24px] font-extrabold tracking-[-0.01em]">Education</h3>
              <ul className="mt-5 space-y-5">
                {education.map((e) => (
                  <li key={e.school} className="border-l-2 border-amber/40 pl-4">
                    <p className="text-fg">{e.school}</p>
                    <p className="text-[15px] text-fg-2">{e.detail}</p>
                    <p className="font-mono text-[13px] text-muted">{e.period}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-display text-[24px] font-extrabold tracking-[-0.01em]">
                Languages
                <Languages size={20} strokeWidth={1.5} className="text-amber" />
              </h3>
              <ul className="mt-5 space-y-2 text-fg-2">
                {spoken.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
