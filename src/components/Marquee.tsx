import { marquee } from '../data';

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {marquee.map((t) => (
        <li key={t} className="flex items-center">
          <span className="px-6 font-display text-[clamp(1.6rem,3vw,2.6rem)] font-extrabold tracking-[-0.02em]">
            {t}
          </span>
          <span aria-hidden="true" className="text-[1.4rem]">
            ✳
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Two tilted bands crossing, one amber and one outlined. */
export default function Marquee() {
  return (
    <div className="relative my-10 h-[180px] sm:h-[220px]" aria-label="Technologies I use">
      <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[3deg] overflow-hidden border-y border-line bg-surface py-4 text-fg-2">
        <div className="flex w-max animate-marquee [animation-direction:reverse]">
          <Row hidden />
          <Row hidden />
        </div>
      </div>
      <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 -rotate-[2deg] overflow-hidden bg-amber py-4 text-bg shadow-[0_20px_50px_-20px_rgba(255,178,36,0.45)]">
        <div className="flex w-max animate-marquee">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  );
}
