import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Send } from 'lucide-react';
import { profile, services } from '../data';
import { Magnetic, Reveal } from './fx';

function LocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Karachi',
    }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t} PKT</span>;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', type: services[1].title, message: '' });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // No backend: the form writes the email for you and opens your mail app.
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${form.type} enquiry from ${form.name || 'your portfolio'}`;
    const body = `Hi Mobeen,\n\n${form.message}\n\n${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const input =
    'w-full rounded-2xl border border-line bg-bg/60 px-4 py-3.5 text-fg placeholder:text-muted transition-colors focus:border-amber/60 focus:outline-none';

  return (
    <section id="contact" className="relative isolate overflow-hidden pt-28 lg:pt-36">
      <div aria-hidden="true" className="absolute -bottom-60 left-1/2 -z-10 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-amber/[0.12] blur-[150px]" />
      <div className="page">
        <Reveal>
          <h2 className="display text-[clamp(3.2rem,11vw,10rem)]">
            Let's build
            <br />
            <span className="text-amber">something.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <Reveal>
            <p className="max-w-[40ch] text-[18px] text-fg-2">
              Hiring for a full-time role, onsite or remote? Or have a product idea, a business system to
              replace or an AI workflow to automate? Tell me about it and I'll get back to you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="break-all font-display text-[clamp(1.4rem,2.6vw,2rem)] font-bold underline decoration-amber/50 decoration-2 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-amber"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-[14px] text-fg-2 transition-colors hover:border-white/40 hover:text-fg"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {[
                { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
                { label: 'GitHub', href: profile.github, Icon: Github },
                { label: 'Resume', href: profile.resume, Icon: ArrowUpRight },
              ].map(({ label, href, Icon }) => (
                <Magnetic key={label} strength={0.25}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <Icon size={17} strokeWidth={1.75} />
                    {label}
                  </a>
                </Magnetic>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={send} className="rounded-[28px] border border-line bg-surface/80 p-6 backdrop-blur sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[14px] text-fg-2">Your name</span>
                  <input
                    className={input}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ayesha Khan"
                    required
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[14px] text-fg-2">What do you need?</span>
                  <select
                    className={`${input} appearance-none`}
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                  >
                    {services.map((s) => (
                      <option key={s.title}>{s.title}</option>
                    ))}
                    <option>Full-time role</option>
                    <option>Something else</option>
                  </select>
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block text-[14px] text-fg-2">Project details</span>
                <textarea
                  className={`${input} min-h-[150px] resize-y`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you building, and by when?"
                  required
                />
              </label>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[14px] text-muted">Opens your email app with this message filled in</p>
                <button type="submit" className="btn-primary h-[52px] px-7">
                  <Send size={17} strokeWidth={2} />
                  Write email
                </button>
              </div>
            </form>
          </Reveal>
        </div>

        <footer className="mt-28 flex flex-col gap-4 border-t border-line py-8 text-[15px] text-fg-2 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>
            Islamabad, local time <span className="text-fg"><LocalTime /></span>
          </span>
          <a href="#top" className="link text-fg">
            Back to top
          </a>
        </footer>
      </div>
    </section>
  );
}
