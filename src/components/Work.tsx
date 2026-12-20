import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { categories, profile, projects, type Project } from '../data';
import { ProjectCover } from './Covers';
import { Reveal } from './fx';
import { useIsDesktop } from './useIsDesktop';

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

function RepoButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-[15px] transition-colors hover:border-white/40 hover:bg-white/5"
    >
      <Github size={16} strokeWidth={1.75} />
      View source
    </a>
  );
}

/* ---------- Featured: cards that stack as you scroll ---------- */

function FeaturedCard({
  p,
  i,
  progress,
  range,
  targetScale,
}: {
  p: Project;
  i: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) {
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const scale = useTransform(progress, range, [1, targetScale]);

  // Phones: a card is usually taller than the screen, so it scrolls normally
  // until its bottom edge reaches the bottom of the screen, then pins there
  // while the next card slides up over it. Short cards pin under the nav.
  const article = useRef<HTMLElement>(null);
  const [pin, setPin] = useState({ top: 0, tall: false });
  const pinTop = useRef(0);
  pinTop.current = pin.top;

  // How far the next card has slid over this one: 0 = not yet, 1 = fully covered.
  // Read from the live layout on every scroll so images loading above can't skew it.
  const { scrollY } = useScroll();
  const covered = useTransform(scrollY, (y) => {
    const wrap = article.current?.parentElement;
    const list = wrap?.parentElement;
    const next = wrap?.nextElementSibling as HTMLElement | null | undefined;
    if (!wrap || !list || !next) return 0;
    let abs = list.getBoundingClientRect().top + y;
    for (let c = list.firstElementChild as HTMLElement | null; c && c !== wrap; c = c.nextElementSibling as HTMLElement | null) {
      abs += c.offsetHeight + parseFloat(getComputedStyle(c.nextElementSibling as Element).marginTop);
    }
    const gap = parseFloat(getComputedStyle(next).marginTop);
    const end = abs + wrap.offsetHeight + gap - pinTop.current;
    const start = Math.max(abs - pinTop.current, abs + wrap.offsetHeight + gap - window.innerHeight);
    return Math.min(1, Math.max(0, (y - start) / Math.max(1, end - start)));
  });
  const mScale = useTransform(covered, [0, 1], [1, 0.9]);
  const dim = useTransform(covered, [0, 1], [0, 0.55]);
  useEffect(() => {
    const el = article.current;
    if (desktop || !el) return;
    const measure = () => {
      const under = 84 + i * 12;
      const h = el.offsetHeight;
      const vh = window.innerHeight;
      setPin(h + under + 12 <= vh ? { top: under, tall: false } : { top: vh - h - 12, tall: true });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [desktop, i]);

  const style = reduce
    ? undefined
    : desktop
      ? { scale, top: `calc(${i * 28}px)` }
      : { scale: mScale, transformOrigin: pin.tall ? 'center bottom' : 'center top' };

  return (
    <div style={desktop ? undefined : { top: pin.top }} className="sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
      <motion.article
        ref={article}
        style={style}
        className="relative w-full origin-top rounded-[32px] border border-line bg-surface p-6 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.6)] sm:p-9 lg:h-[min(640px,82vh)] lg:p-11"
      >
        <div className="grid h-full gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[14px] text-amber">
                {String(i + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
              </span>
              <span className="chip">{p.category}</span>
            </div>
            <h3 className="display mt-6 text-[clamp(2.2rem,4vw,3.6rem)]">{p.title}</h3>
            <p className="mt-2 text-[18px] text-amber/90">{p.tagline}</p>
            <p className="mt-4 text-fg-2">{p.description}</p>
            {p.points && (
              <ul className="mt-4 hidden space-y-1.5 text-[15px] text-fg-2 xl:block">
                {p.points.slice(0, 3).map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-amber" />
                    {pt}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 flex flex-wrap gap-2 lg:mt-auto lg:pt-6">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
            {p.repo && (
              <div className="mt-6">
                <RepoButton href={p.repo} />
              </div>
            )}
          </div>

          <div className="relative min-h-[280px] overflow-hidden rounded-[20px] lg:min-h-0">
            {p.image ? (
              <img
                src={p.image}
                alt={`${p.title} screenshot`}
                loading="lazy"
                className="h-full w-full rounded-[20px] border border-line object-cover object-top"
              />
            ) : (
              p.cover && (
                <div className="h-full [&>figure]:h-full">
                  <ProjectCover cover={p.cover} compact />
                </div>
              )
            )}
          </div>
        </div>
        {!desktop && !reduce && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dim }}
            className="pointer-events-none absolute inset-0 rounded-[32px] bg-bg"
          />
        )}
      </motion.article>
    </div>
  );
}

function Featured() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <div ref={ref} className="mt-14 space-y-8 lg:mt-4 lg:space-y-0">
      {featured.map((p, i) => (
        <FeaturedCard
          key={p.id}
          p={p}
          i={i}
          progress={scrollYProgress}
          range={[i / featured.length, 1]}
          targetScale={1 - (featured.length - i) * 0.035}
        />
      ))}
    </div>
  );
}

/* ---------- The rest: filterable grid ---------- */

function ProjectCard({ p }: { p: Project }) {
  const Wrapper = p.repo ? 'a' : 'div';
  return (
    <Wrapper
      {...(p.repo ? { href: p.repo, target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-amber/40 active:scale-[0.98] active:border-amber/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-[#0d1226]">
        {p.image ? (
          <img
            src={p.image}
            alt={`${p.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          p.cover && (
            <div className="h-full p-3 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
              <ProjectCover cover={p.cover} />
            </div>
          )
        )}
        {p.repo && (
          <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-bg/80 text-fg backdrop-blur transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-amber group-hover:text-bg">
            <ArrowUpRight size={18} strokeWidth={2} />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[14px] text-amber">{p.category}</p>
        <h3 className="mt-1 font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em]">{p.title}</h3>
        <p className="mt-1 text-fg">{p.tagline}</p>
        <p className="mt-3 text-[15px] text-fg-2">{p.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {p.stack.slice(0, 4).map((s) => (
            <span key={s} className="chip text-[12px]">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Wrapper>
  );
}

function Archive() {
  const [cat, setCat] = useState<(typeof categories)[number]>('All');
  const list = cat === 'All' ? rest : rest.filter((p) => p.category === cat);
  const counts = (c: string) => (c === 'All' ? rest.length : rest.filter((p) => p.category === c).length);

  return (
    <div className="mt-28 lg:mt-36">
      <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <h3 className="display text-[clamp(2.2rem,4.5vw,4rem)]">More things I've built</h3>
          <p className="mt-3 max-w-[48ch] text-fg-2">
            Client-style builds and side projects, from booking systems to scrapers. Click any card with an
            arrow to read the code.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              disabled={counts(c) === 0}
              className={`relative h-10 rounded-full px-4 text-[15px] transition-colors disabled:opacity-30 ${
                cat === c ? 'text-bg' : 'text-fg-2 hover:text-fg'
              }`}
            >
              {cat === c && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-amber"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">
                {c} <span className="tabular-nums opacity-60">{counts(c)}</span>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-12 flex justify-center">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          <Github size={18} strokeWidth={1.75} />
          Everything else on GitHub
        </a>
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative pb-28 pt-28 lg:pt-36">
      <div className="page">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="section-title">
            Selected work
            <sup className="ml-2 align-super font-sans text-[0.32em] font-medium tracking-normal text-amber">
              ({projects.length})
            </sup>
          </h2>
          <p className="max-w-[44ch] text-fg-2">
            Four builds I'd walk a new client through first: an AI pipeline, two point of sale systems and a
            full MERN product.
          </p>
        </Reveal>
        <Featured />
        <Archive />
      </div>
    </section>
  );
}
