import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experience } from '../data';
import { Reveal } from './fx';

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="border-y border-line bg-surface/50">
      <div className="page grid gap-14 py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-36">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="section-title">Where I've worked</h2>
          <p className="mt-5 max-w-[40ch] text-fg-2">
            An agentic AI internship at CENTECH NESCOM, alongside freelance client work I've been doing since
            2023.
          </p>
        </div>

        <ol ref={ref} className="relative pl-10">
          <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded bg-white/10" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute bottom-2 left-[7px] top-2 w-[2px] origin-top rounded bg-amber"
          />
          {experience.map((e, i) => (
            <li key={e.role} className={`relative ${i > 0 ? 'mt-16' : ''}`}>
              <span
                aria-hidden="true"
                className={`absolute -left-10 top-1 h-4 w-4 rounded-full border-2 ${
                  i === 0 ? 'border-amber bg-amber shadow-[0_0_0_6px_rgba(255,178,36,0.15)]' : 'border-amber bg-bg'
                }`}
              />
              <Reveal>
                <p className="font-mono text-[14px] text-amber">{e.period}</p>
                <h3 className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-tight tracking-[-0.02em]">
                  {e.role}
                </h3>
                <p className="mt-1 text-fg">
                  {e.org}, {e.place}
                </p>
                <ul className="mt-5 space-y-2.5 text-fg-2">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-fg-2" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
