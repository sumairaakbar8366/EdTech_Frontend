import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export const dateTime = (iso: string) => new Date(iso).toLocaleString('en-GB', { timeZone: 'Asia/Karachi', dateStyle: 'medium', timeStyle: 'short' });
export const longDateTime = (iso: string) => new Date(iso).toLocaleString('en-GB', { timeZone: 'Asia/Karachi', dateStyle: 'full', timeStyle: 'short' });

/**
 * What is printed when "Print" is pressed: drawn outside the app, hidden on screen, and the only thing the
 * printer sees. Put the same content in a preview on the page if people should check it first.
 */
export function PrintPortal({ children, landscape = false }: { children: ReactNode; landscape?: boolean }) {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `.osch-print{display:none}@media print{#root{display:none!important}.osch-print{display:block!important}@page{size:A4 ${landscape ? 'landscape' : 'portrait'};margin:12mm}.osch-break{break-after:page;page-break-after:always}.osch-keep{break-inside:avoid}}`;
    document.head.appendChild(style);
    return () => style.remove();
  }, [landscape]);
  return createPortal(<div className="osch-print" style={{ color: '#111', fontFamily: 'Inter, Arial, sans-serif' }}>{children}</div>, document.body);
}

/** One roll number slip: who, where, when, and what to bring. */
export function Slip({ roll, name, father, className, school, program, venue, address, city, startsAt, minutes, notes }: { roll: string | null; name: string; father: string | null; className: string; school: string; program: string; venue: string | null; address?: string | null; city?: string; startsAt: string | null; minutes?: number; notes?: string | null }) {
  const row = (k: string, v: ReactNode) => <tr><td style={{ padding: '3px 10px 3px 0', color: '#555', whiteSpace: 'nowrap', verticalAlign: 'top' }}>{k}</td><td style={{ padding: '3px 0', fontWeight: 600 }}>{v}</td></tr>;
  return (
    <div className="osch-keep" style={{ border: '2px solid #14213d', borderRadius: 10, padding: '14px 18px', marginBottom: 14, width: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid #ccc', paddingBottom: 6, marginBottom: 8 }}>
        <div><div style={{ fontSize: 11, letterSpacing: 2, color: '#c2410c', fontWeight: 700 }}>SCREENING TEST · ROLL NUMBER SLIP</div><div style={{ fontSize: 16, fontWeight: 800 }}>{program}</div></div>
        <div style={{ textAlign: 'right' }}><div style={{ fontSize: 11, color: '#555' }}>Roll no.</div><div style={{ fontSize: 24, fontWeight: 800, fontFamily: 'monospace' }}>{roll ?? 'to follow'}</div></div>
      </div>
      <table style={{ fontSize: 13, borderCollapse: 'collapse' }}><tbody>
        {row('Student', name)}{father && row('Father', father)}{row('Class', className)}{row('School', school)}
        {startsAt && row('Date and time', `${longDateTime(startsAt)}${minutes ? ` (about ${minutes} minutes)` : ''}`)}
        {venue && row('Venue', `${venue}${address ? `, ${address}` : ''}${city ? `, ${city}` : ''}`)}
      </tbody></table>
      <div style={{ marginTop: 8, fontSize: 12, color: '#333' }}>Bring this slip, a pen and your school card or any proof of identity. Please arrive 30 minutes early.{notes ? ` ${notes}` : ''}</div>
    </div>
  );
}

/** A certificate for a student who was chosen. */
export function Certificate({ name, program, sponsor, school, date }: { name: string; program: string; sponsor: string | null; school: string; date: string }) {
  return (
    <div className="osch-break" style={{ border: '10px double #14213d', padding: '40px 50px', textAlign: 'center', height: '170mm', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ fontSize: 14, letterSpacing: 6, color: '#c2410c', fontWeight: 700 }}>SKOOL EDTECH</div>
      <div style={{ fontSize: 40, fontWeight: 800, margin: '14px 0 6px', color: '#14213d' }}>Certificate of Achievement</div>
      <div style={{ fontSize: 16, color: '#444' }}>is proudly presented to</div>
      <div style={{ fontSize: 38, fontWeight: 800, margin: '14px 0', borderBottom: '2px solid #14213d', display: 'inline-block', padding: '0 30px 4px', alignSelf: 'center' }}>{name}</div>
      <div style={{ fontSize: 17, lineHeight: 1.6, color: '#222' }}>of <b>{school}</b><br />for being chosen for the scholarship<br /><b style={{ fontSize: 22 }}>{program}</b>{sponsor && <><br />sponsored by <b>{sponsor}</b></>}</div>
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 46, fontSize: 13, color: '#444' }}>
        <div><div style={{ borderTop: '1px solid #333', width: 190, paddingTop: 4 }}>Programme director</div></div>
        <div style={{ alignSelf: 'flex-end' }}>{date}</div>
        <div><div style={{ borderTop: '1px solid #333', width: 190, paddingTop: 4 }}>{sponsor ?? 'Sponsor'}</div></div>
      </div>
    </div>
  );
}
