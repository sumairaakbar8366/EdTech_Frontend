import { ArrowRight, Bot, MessageCircle, Send, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { ANSWERS, findAnswers, STARTERS, TOPICS, type Answer } from '@/features/marketing/content/assistant.content';
import { whatsappLink } from '@/features/website/social';
import { usePublicSiteSettings } from '@/features/website/siteService';

type Msg = { from: 'me'; text: string } | { from: 'bot'; text: string; link?: Answer['link']; more?: Answer[] };

const GREETING: Msg = { from: 'bot', text: 'Hello! I am the Skool EdTech helper. Ask me about registering, fees, attendance, the app, security or plans, or pick a question below. I answer from our guide and I am not a person, so for anything else use the buttons to write to us.' };

const isStatic = (to: string) => to.endsWith('.html');

function LinkButton({ link, onGo }: { link: NonNullable<Answer['link']>; onGo: () => void }) {
  const cls = 'mt-2 inline-flex items-center gap-1.5 rounded-lg bg-orange-50 px-3 py-1.5 text-sm font-semibold text-orange-700 ring-1 ring-orange-200 hover:bg-orange-100';
  return isStatic(link.to)
    ? <a href={link.to} className={cls}>{link.label} <ArrowRight size={14} /></a>
    : <Link to={link.to} onClick={onGo} className={cls}>{link.label} <ArrowRight size={14} /></Link>;
}

/**
 * The help button at the side of every marketing page: a small question-and-answer helper that works
 * from a fixed list (nothing is sent anywhere), and a WhatsApp button when the company has set its number.
 */
export function HelpAssistant() {
  const site = usePublicSiteSettings().data;
  const wa = site?.whatsapp ? whatsappLink(site.whatsapp) : null;
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [text, setText] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [msgs, open]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  const show = (a: Answer, asked: string) => setMsgs((m) => [...m, { from: 'me', text: asked }, { from: 'bot', text: a.a, link: a.link }]);
  const ask = (question: string) => {
    const exact = ANSWERS.find((a) => a.q === question);
    if (exact) return show(exact, question);
    const found = findAnswers(question);
    const [best, ...rest] = found;
    if (!best) {
      setMsgs((m) => [...m, { from: 'me', text: question }, { from: 'bot', text: 'I do not have an answer for that. Try other words, pick one of the questions, or write to us and a real person will reply.' }]);
      return;
    }
    setMsgs((m) => [...m, { from: 'me', text: question }, { from: 'bot', text: best.a, link: best.link, more: rest }]);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = text.trim().slice(0, 200);
    if (!q) return;
    setText('');
    ask(q);
  };

  const list = ANSWERS.filter((a) => (topic ? a.topic === topic : STARTERS.includes(a.q)));

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <section role="dialog" aria-label="Skool EdTech helper" className="flex h-[min(34rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl bg-white text-slate-800 shadow-2xl ring-1 ring-slate-200">
          <header className="flex items-center gap-3 bg-[#14213d] px-4 py-3 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-orange-500"><Bot size={20} /></span>
            <div className="min-w-0 flex-1"><div className="font-bold leading-tight">Skool EdTech helper</div><div className="text-xs text-slate-300">Answers from our guide</div></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close helper" className="grid h-8 w-8 place-items-center rounded-lg hover:bg-white/10"><X size={18} /></button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-3 py-3" aria-live="polite">
            {msgs.map((m, i) => m.from === 'me'
              ? <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#14213d] px-3.5 py-2 text-[15px] text-white">{m.text}</div>
              : (
                <div key={i} className="max-w-[92%]">
                  <div className="rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[15px] leading-relaxed text-slate-700 shadow-sm ring-1 ring-slate-200">{m.text}</div>
                  {m.link && <LinkButton link={m.link} onGo={() => setOpen(false)} />}
                  {m.more && m.more.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5"><span className="w-full text-xs font-semibold text-slate-500">Related</span>{m.more.map((a) => <button key={a.q} type="button" onClick={() => show(a, a.q)} className="rounded-full bg-white px-3 py-1 text-left text-[13px] text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100">{a.q}</button>)}</div>
                  )}
                </div>
              ))}
            <div ref={end} />
          </div>

          <div className="border-t border-slate-200 bg-white px-3 pt-2">
            <div className="flex gap-1.5 overflow-x-auto pb-2" role="tablist" aria-label="Topics">
              <button type="button" role="tab" aria-selected={topic === null} onClick={() => setTopic(null)} className={`shrink-0 rounded-full px-3 py-1 text-[13px] font-semibold ring-1 ${topic === null ? 'bg-orange-500 text-white ring-orange-500' : 'bg-white text-slate-600 ring-slate-300 hover:bg-slate-100'}`}>Popular</button>
              {TOPICS.map((t) => <button key={t.id} type="button" role="tab" aria-selected={topic === t.id} onClick={() => setTopic(t.id)} className={`shrink-0 rounded-full px-3 py-1 text-[13px] font-semibold ring-1 ${topic === t.id ? 'bg-orange-500 text-white ring-orange-500' : 'bg-white text-slate-600 ring-slate-300 hover:bg-slate-100'}`}>{t.label}</button>)}
            </div>
            <div className="mb-2 flex max-h-24 flex-wrap gap-1.5 overflow-y-auto">
              {list.map((a) => <button key={a.q} type="button" onClick={() => show(a, a.q)} className="rounded-lg bg-slate-100 px-2.5 py-1 text-left text-[13px] text-slate-700 hover:bg-slate-200">{a.q}</button>)}
            </div>
            <form onSubmit={submit} className="flex items-center gap-2 pb-3">
              <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={200} placeholder="Type your question…" aria-label="Your question" className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
              <button type="submit" aria-label="Send" className="grid h-10 w-10 place-items-center rounded-xl bg-orange-500 text-white hover:bg-orange-600"><Send size={17} /></button>
            </form>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 py-2 text-[13px]">
              <span className="text-slate-500">Need a person?</span>
              <span className="flex gap-3 font-semibold">
                <Link to="/contact" onClick={() => setOpen(false)} className="text-primary-700 hover:underline">Write to us</Link>
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">WhatsApp</a>}
              </span>
            </div>
          </div>
        </section>
      )}

      <div className="flex items-center gap-3">
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" title="Chat on WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-lg ring-1 ring-black/5 transition hover:scale-105">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.27-1.38A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.95-.4-4.2-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.1 8.1 0 1 1 7 3.87Zm4.45-6.07c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.94-1.2 7.3 7.3 0 0 1-1.34-1.67c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" /></svg>
          </a>
        )}
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="inline-flex h-12 items-center gap-2 rounded-full bg-orange-500 px-4 font-bold text-white shadow-lg ring-1 ring-black/5 transition hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
          {open ? <X size={20} /> : <MessageCircle size={20} />}<span className="max-[420px]:hidden">{open ? 'Close' : 'Need help?'}</span>
        </button>
      </div>
    </div>
  );
}
