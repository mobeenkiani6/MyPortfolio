import { useId } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { profile, stats } from '../data';
import { CountUp, Magnetic } from './fx';
import portrait from './profile.jpeg';

const ease = [0.16, 1, 0.3, 1] as const;

function Line({ children, i }: { children: React.ReactNode; i: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="flex flex-wrap items-center gap-x-[0.22em]"
        initial={reduce ? { opacity: 0 } : { y: '105%' }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.15 + i * 0.1, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Circular badge with text running around a ring (after React Bits' CircularText). */
function RingBadge({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const id = `ring-${useId().replace(/:/g, '')}`;
  const text = 'FULL STACK DEVELOPER ✳ AI ENGINEER ✳ ';
  return (
    <a
      href="#contact"
      aria-label="Get in touch"
      className={`group grid h-32 w-32 place-items-center rounded-full bg-amber text-bg shadow-[0_18px_40px_-12px_rgba(255,178,36,0.55)] ${className}`}
    >
      <motion.svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: reduce ? 40 : 16, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id={id} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-current font-sans text-[9.4px] font-semibold tracking-[0.12em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </motion.svg>
      <ArrowUpRight
        size={30}
        strokeWidth={2.25}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:rotate-45"
      />
    </a>
  );
}

function Portrait({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 0, rotate: 3 } : { y: 40, rotate: 0 }}
      animate={{ y: 0, rotate: 3, opacity: 1 }}
      transition={{ duration: 1.1, delay: 0.35, ease }}
      className={`relative ${className}`}
    >
      <div className="overflow-hidden rounded-[30px] border border-white/10 bg-surface p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="relative overflow-hidden rounded-[24px]">
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            className="aspect-[4/5] w-full object-cover object-[50%_22%]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/90 via-bg/50 to-transparent px-5 pb-4 pt-16">
            <p className="font-display text-[22px] font-extrabold leading-none tracking-[-0.01em]">
              {profile.shortName}
            </p>
            <p className="mt-1 text-[14px] text-fg-2">Full stack and AI engineer</p>
          </div>
        </div>
      </div>
      <RingBadge className="absolute -left-14 -top-10 -rotate-3" />
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const glowY = useTransform(scrollY, [0, 800], [0, 160]);

  return (
    <section id="top" className="relative isolate overflow-hidden pt-24 sm:pt-36">
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: glowY }}
        className="absolute -right-40 -top-40 -z-10 h-[640px] w-[640px] rounded-full bg-amber/[0.13] blur-[140px]"
      />
      <div aria-hidden="true" className="absolute -left-60 top-60 -z-10 h-[520px] w-[520px] rounded-full bg-sky/[0.10] blur-[140px]" />

      <div className="page">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(260px,320px)] lg:gap-16">
        <div>
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-fg-2"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-mint">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            Open to full-time roles and freelance work
          </span>
          <span>Islamabad, Pakistan. Onsite or remote</span>
        </motion.div>

        <h1 className="display mt-5 text-[clamp(2.9rem,7vw,7.2rem)] sm:mt-8">
          <Line i={0}>I build web apps,</Line>
          <Line i={1}>POS systems</Line>
          <Line i={2}>
            <span>
              and <span className="text-amber">AI agents</span>
            </span>
            <motion.span
              aria-hidden="true"
              className="inline-block text-[0.7em] text-amber"
              animate={{ rotate: 360 }}
              transition={{ duration: reduce ? 30 : 12, repeat: Infinity, ease: 'linear' }}
            >
              ✳
            </motion.span>
          </Line>
        </h1>
        <p className="mt-4 max-w-[26ch] font-display text-[clamp(1.45rem,2.6vw,2.3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-fg sm:mt-6 sm:max-w-none">
          <Line i={3}>Software that pays for itself in hours saved and sales won.</Line>
        </p>
        </div>
        <Portrait className="mx-auto hidden w-full max-w-[320px] lg:block" />
        </div>

        <div className="mt-6 grid items-end gap-7 sm:mt-10 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <motion.p
            initial={reduce ? false : { y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease }}
            className="max-w-[54ch] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-fg-2"
          >
            I'm <span className="text-fg">{profile.name}</span>, a full stack developer who has spent three
            years shipping React, Next.js and Node products for clients, and most recently built a six-agent
            event discovery engine with LangGraph at CENTECH NESCOM.
          </motion.p>

          <motion.div
            initial={reduce ? false : { y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
            className="flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a href="#work" className="btn-primary h-14 px-7 text-[17px]">
                See my work
                <ArrowDown size={18} strokeWidth={2} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.resume} download className="btn-ghost h-14 px-7 text-[17px]">
                <Download size={18} strokeWidth={1.75} />
                Download CV
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <Portrait className="mx-auto mt-14 w-[74%] max-w-[300px] lg:hidden" />

        <dl className="mt-14 grid sm:mt-20 grid-cols-2 border-t border-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse py-7 pr-4 ${i % 2 === 1 ? 'pl-5 sm:pl-8' : ''} ${
                i > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''
              } ${i % 2 === 1 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''}`}
            >
              <dt className="mt-1 text-[15px] text-fg-2">{s.label}</dt>
              <dd className="display text-[clamp(2.6rem,5vw,4rem)] text-fg">
                <CountUp to={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
