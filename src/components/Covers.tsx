// Interface sketches for projects without screenshots. Drawn in HTML so
// they stay sharp; all data shown is sample data.

import { ArrowLeft, ArrowRight, RotateCw, ScanBarcode } from 'lucide-react';
import type { Cover } from '../data';
import PipelineDemo from './PipelineDemo';

const frame = 'h-full w-full overflow-hidden rounded-[18px] border border-line bg-[#0d1226] text-[13px] text-fg-2';

export function KdsCover() {
  const cols = [
    {
      name: 'New',
      tone: 'text-sky',
      tickets: [
        { kind: 'Table 6', id: 'T-212', items: ['2 chicken karahi', '4 naan', '1 raita'], note: '' },
        { kind: 'Delivery', id: 'D-088', items: ['1 beef pulao', '2 mint lemonade'], note: 'Rider not assigned' },
      ],
    },
    {
      name: 'Cooking',
      tone: 'text-amber',
      tickets: [{ kind: 'Table 2', id: 'T-209', items: ['1 mutton handi', '3 roti'], note: 'Modified: no chillies' }],
    },
    {
      name: 'Ready',
      tone: 'text-mint',
      tickets: [{ kind: 'Takeaway', id: 'A-031', items: ['2 chicken tikka', '1 salad'], note: '' }],
    },
  ];
  return (
    <div className={`${frame} grid grid-cols-3 gap-2 p-3`}>
      {cols.map((c) => (
        <div key={c.name} className="flex flex-col gap-2 rounded-xl bg-white/[0.03] p-2">
          <div className="flex items-baseline justify-between px-1">
            <span className={`font-medium ${c.tone}`}>{c.name}</span>
            <span className="tabular-nums text-muted">{c.tickets.length}</span>
          </div>
          {c.tickets.map((t) => (
            <div key={t.id} className="rounded-lg border border-line bg-surface p-2.5 leading-snug">
              <div className="mb-1 flex justify-between gap-2">
                <span className="font-medium text-fg">{t.kind}</span>
                <span className="hidden font-mono text-[11px] text-muted xl:inline">{t.id}</span>
              </div>
              {t.items.map((it) => (
                <p key={it}>{it}</p>
              ))}
              {t.note && <p className="mt-1 text-[12px] text-amber">{t.note}</p>}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function CheckoutCover() {
  const products = [
    ['Basmati rice 5kg', '2,150'],
    ['Olper milk 1L', '310'],
    ['Lipton tea 190g', '640'],
    ['Dettol soap', '185'],
    ['Shan masala', '140'],
    ['Nestle water 1.5L', '120'],
  ];
  const cart = [
    ['Basmati rice 5kg', 1, '2,150'],
    ['Olper milk 1L', 3, '930'],
    ['Lipton tea 190g', 1, '640'],
  ];
  return (
    <div className={`${frame} grid grid-cols-[1.4fr_1fr]`}>
      <div className="border-r border-line p-3">
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-muted">
          <ScanBarcode size={15} strokeWidth={1.5} />
          Scan or search product
        </div>
        <div className="grid grid-cols-2 gap-2">
          {products.map(([n, p], i) => (
            <div
              key={n}
              className={`rounded-lg border p-2.5 ${i === 1 ? 'border-amber/60 bg-amber/10' : 'border-line bg-surface'}`}
            >
              <p className="truncate text-fg">{n}</p>
              <p className="tabular-nums text-muted">Rs {p}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col p-3">
        <p className="mb-2 font-medium text-fg">Current sale</p>
        <div className="space-y-1.5">
          {cart.map(([n, q, t]) => (
            <div key={n as string} className="flex justify-between gap-2">
              <span className="truncate">
                {q} × {n}
              </span>
              <span className="tabular-nums text-fg">{t}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto space-y-1 border-t border-line pt-2">
          <div className="flex justify-between">
            <span>Loyalty discount</span>
            <span className="tabular-nums text-mint">−186</span>
          </div>
          <div className="flex justify-between text-[15px] font-medium text-fg">
            <span>Total</span>
            <span className="tabular-nums">Rs 3,534</span>
          </div>
          <div className="mt-2 rounded-lg bg-amber py-2 text-center font-medium text-bg">Charge</div>
        </div>
      </div>
    </div>
  );
}

export function BrowserCover() {
  return (
    <div className={`${frame} flex flex-col`}>
      <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
        <ArrowLeft size={15} strokeWidth={1.5} className="text-fg" />
        <ArrowRight size={15} strokeWidth={1.5} className="text-muted" />
        <RotateCw size={14} strokeWidth={1.5} className="text-muted" />
        <div className="ml-1 flex-1 rounded-full bg-surface px-3 py-1 font-mono text-[12px] text-fg">
          tidepool.zz
        </div>
      </div>
      <div className="grid flex-1 grid-cols-[1fr_0.7fr]">
        <div className="p-4">
          <p className="font-display text-[22px] font-extrabold leading-none text-fg">Tidepool</p>
          <p className="mt-2 leading-snug">A one-page site about rock pools, linked to its neighbours.</p>
          <p className="mt-3 text-sky underline underline-offset-2">lighthouse.zz</p>
          <p className="text-sky underline underline-offset-2">harbour.zz</p>
          <p className="text-muted line-through">driftwood.zz (missing)</p>
        </div>
        <div className="border-l border-line p-3">
          <p className="mb-2 font-medium text-fg">History</p>
          {['tidepool.zz', 'lighthouse.zz', 'harbour.zz', 'tidepool.zz'].map((h, i) => (
            <p key={i} className={`truncate font-mono text-[12px] ${i === 0 ? 'text-amber' : ''}`}>
              {h}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ScraperCover() {
  const rows = [
    ['Show HN: A tiny SQLite browser', 412],
    ['Why Bun is fast', 356],
    ['The architecture of a scraper', 288],
    ['Ask HN: What are you building?', 241],
    ['Postgres as a queue', 199],
  ];
  return (
    <div className={`${frame} flex flex-col p-3`}>
      <div className="mb-3 grid grid-cols-3 gap-2">
        {[
          ['Stories', '15'],
          ['Next scrape', '10 min'],
          ['Status', 'live'],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-line bg-surface p-2">
            <p className="text-muted">{k}</p>
            <p className={`font-medium ${v === 'live' ? 'text-mint' : 'text-fg'}`}>{v}</p>
          </div>
        ))}
      </div>
      <div className="space-y-1.5">
        {rows.map(([t, p], i) => (
          <div key={t as string} className="flex items-center gap-3 rounded-lg px-2 py-1.5 odd:bg-white/[0.03]">
            <span className="w-4 font-mono text-[12px] text-muted">{i + 1}</span>
            <span className="flex-1 truncate text-fg">{t}</span>
            <span className="font-mono text-[12px] tabular-nums text-amber">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectCover({ cover, compact = false }: { cover: Cover; compact?: boolean }) {
  switch (cover) {
    case 'pipeline':
      return <PipelineDemo compact={compact} />;
    case 'kds':
      return <KdsCover />;
    case 'checkout':
      return <CheckoutCover />;
    case 'browser':
      return <BrowserCover />;
    case 'scraper':
      return <ScraperCover />;
  }
}
