import { Bot, LayoutDashboard, Layers, Store } from 'lucide-react';
import { services } from '../data';
import { Reveal, SpotlightCard } from './fx';

const ICONS = [Bot, Layers, Store, LayoutDashboard];
const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

export default function Services() {
  return (
    <section id="services" className="page py-28 lg:py-36">
      <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="section-title max-w-[12ch]">What I can build for you</h2>
        <p className="max-w-[44ch] text-fg-2">
          Hand me a business problem and I'll take it from database schema to a deployed interface your team
          actually enjoys using.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-12">
        {services.map((s, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal key={s.title} delay={i * 0.06} className={SPANS[i]}>
              <SpotlightCard className="h-full">
                <div className="flex h-full flex-col p-7 sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber/10 text-amber">
                      <Icon size={26} strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-[14px] text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 font-display text-[clamp(1.7rem,2.6vw,2.3rem)] font-extrabold leading-tight tracking-[-0.02em]">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-fg-2">{s.body}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-8">
                    {s.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
