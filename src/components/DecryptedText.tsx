import { useEffect, useState } from 'react';

// Adapted from the DecryptedText idea in React Bits (reactbits.dev):
// characters resolve left to right out of noise. Used here for values
// that come out of the extraction step, so the effect matches what the
// pipeline actually does.

const NOISE = 'abcdefghijklmnopqrstuvwxyz0123456789-_/#';

type Props = {
  text: string;
  active: boolean;
  duration?: number;
  className?: string;
};

export default function DecryptedText({ text, active, duration = 600, className }: Props) {
  const [shown, setShown] = useState('');

  useEffect(() => {
    if (!active) {
      setShown('');
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setShown(text);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const settled = Math.floor(progress * text.length);
      let out = text.slice(0, settled);
      for (let i = settled; i < text.length; i++) {
        out += text[i] === ' ' ? ' ' : NOISE[Math.floor(Math.random() * NOISE.length)];
      }
      setShown(out);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, text, duration]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
