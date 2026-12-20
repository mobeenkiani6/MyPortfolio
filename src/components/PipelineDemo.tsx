import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import DecryptedText from './DecryptedText';

// A scripted replay of one EventSphere AI run. The input is a sample
// article, not real data; the stages mirror the actual LangGraph graph.

const INPUT =
  'ISLAMABAD: Organisers said on Monday the Islamabad Tech Summit will return to the Jinnah Convention Centre on 14 March, with two days of talks on cloud and applied AI. Registration opens this week.';

const STEPS = [
  { label: 'Plan search', detail: 'queries for upcoming tech events in Islamabad' },
  { label: 'Discover sources', detail: 'RSS feeds and web search via Tavily' },
  { label: 'Extract fields', detail: 'structured output against the event schema' },
  { label: 'Deduplicate', detail: 'compare with stored events by title, date, venue' },
  { label: 'Persist', detail: 'validated record written to the events table' },
];

const RECORD: [string, string][] = [
  ['title', 'Islamabad Tech Summit'],
  ['date', '2027-03-14'],
  ['venue', 'Jinnah Convention Centre'],
  ['category', 'technology'],
  ['subcategory', 'conference'],
];

const STEP_MS = 900;

export default function PipelineDemo({ compact = false }: { compact?: boolean }) {
  // step = index of the running stage; STEPS.length means finished
  const [step, setStep] = useState(-1);
  const timer = useRef<number>();

  const run = useCallback(() => {
    window.clearInterval(timer.current);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setStep(STEPS.length);
      return;
    }
    setStep(0);
    timer.current = window.setInterval(() => {
      setStep((s) => {
        if (s >= STEPS.length - 1) window.clearInterval(timer.current);
        return s + 1;
      });
    }, STEP_MS);
  }, []);

  const panel = useRef<HTMLElement>(null);

  // Start the first run once the panel is actually on screen
  // (below the fold on phones, beside the headline on desktop).
  useEffect(() => {
    let start: number | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start = window.setTimeout(run, 500);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    if (panel.current) io.observe(panel.current);
    return () => {
      io.disconnect();
      window.clearTimeout(start);
      window.clearInterval(timer.current);
    };
  }, [run]);

  const extracted = step > 2;
  const done = step >= STEPS.length;
  const recordState = step >= STEPS.length ? 'stored' : step > 3 ? 'unique' : extracted ? 'draft' : 'empty';

  return (
    <figure ref={panel} className="rounded-[18px] border border-line bg-[#0d1226] text-[15px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <figcaption className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
        <span className="text-fg-2">Sample run of EventSphere AI</span>
        <button
          type="button"
          onClick={run}
          disabled={!done}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[14px] text-fg-2 transition-colors hover:bg-white/5 hover:text-fg disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <RotateCcw size={15} strokeWidth={1.5} aria-hidden="true" />
          Replay
        </button>
      </figcaption>

      <div className={compact ? 'hidden' : 'px-5 pb-5 pt-4'}>
        <p className="mb-1.5 text-[14px] text-muted">Input, from an RSS item</p>
        <p className="font-mono text-[13px] leading-[1.65] text-fg-2">{INPUT}</p>
      </div>

      <ol className={compact ? 'border-b border-line' : 'border-y border-line'}>
        {STEPS.map((s, i) => {
          const state = i < step ? 'done' : i === step ? 'running' : 'waiting';
          return (
            <li
              key={s.label}
              className="relative grid grid-cols-[1.75rem_1fr_auto] items-baseline gap-x-3 border-b border-line px-5 py-2.5 last:border-b-0"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-[2px] bg-amber transition-opacity duration-200 ${
                  state === 'running' ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <span className="font-mono text-[13px] tabular-nums text-muted">{i + 1}</span>
              <span className={state === 'waiting' ? 'text-muted' : 'text-fg'}>
                {s.label}
                <span className="block text-[14px] leading-snug text-muted sm:inline sm:pl-2">{s.detail}</span>
              </span>
              <span
                className={`font-mono text-[12px] ${
                  state === 'running' ? 'text-amber' : state === 'done' ? 'text-mint' : 'text-muted/70'
                }`}
              >
                {state}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="px-5 py-4">
        <div className="mb-2 flex items-baseline justify-between">
          <p className="text-[14px] text-muted">Output record</p>
          <p className="font-mono text-[12px] text-fg-2">{recordState}</p>
        </div>
        <pre className="overflow-x-auto font-mono text-[13px] leading-[1.75] text-fg">
          <code>
            {'{\n'}
            {RECORD.map(([key, value], i) => (
              <span key={key}>
                {'  '}
                <span className="text-muted">"{key}"</span>
                {': '}
                {extracted ? (
                  <span className="text-amber">
                    "<DecryptedText text={value} active={extracted} duration={500 + i * 120} />"
                  </span>
                ) : (
                  <span className="text-muted/60">null</span>
                )}
                {i < RECORD.length - 1 ? ',' : ''}
                {'\n'}
              </span>
            ))}
            {'}'}
          </code>
        </pre>
      </div>
    </figure>
  );
}
