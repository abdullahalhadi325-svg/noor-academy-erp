import React, { useState } from 'react'
import { CLASSES, SUBJECTS } from './lib/data.js'
import { taka, bnNum, resultOf, meritList, studentAttendancePct } from './lib/calc.js'
export const today = () => new Date().toISOString().slice(0, 10)
export const monthNow = () => new Date().toISOString().slice(0, 7)
export const className = (id, lang) => { const c = CLASSES.find(x => x.id === id); return lang === 'bn' ? c?.name : c?.en }
export const subjectName = (id, lang) => { const s = SUBJECTS.find(x => x.id === id); return lang === 'bn' ? s?.name : s?.en }
export const inp = 'w-full min-h-[50px] rounded-2xl border border-line bg-white px-4 py-3 outline-none focus:border-amber focus:ring-2 focus:ring-amber/30'
const ICONS = {
  home: 'M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  check: 'M20 6L9 17l-5-5',
  wallet: 'M21 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16v-5M21 12h-5a2 2 0 0 0 0 4h5z',
  award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8',
  calendar: 'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.9l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.9-2.9l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.9-2.9l.1.1a1.7 1.7 0 0 0 1.9.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1a1.7 1.7 0 0 0-.3 1.9v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  plus: 'M12 5v14M5 12h14',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  x: 'M18 6L6 18M6 6l12 12',
  chev: 'M9 18l6-6-6-6',
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  spark: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z',
  play: 'M6 4l14 8-14 8z',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  inbox: 'M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.1z',
  chart: 'M3 3v18h18M8 17V9M13 17V5M18 17v-7',
}
export const Icon = ({ n, s = 22, cls = '' }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true"><path d={ICONS[n] || ICONS.home} /></svg>
)

export function Sheet({ title, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-navy/60 fadein" onClick={onClose} />
      <div className={`relative bg-card w-full ${wide ? 'sm:max-w-2xl' : 'sm:max-w-lg'} max-h-[92dvh] rounded-t-[26px] sm:rounded-[26px] sheetup flex flex-col shadow-2xl`}>
        <div className="pt-2.5 pb-1 flex justify-center sm:hidden"><div className="w-11 h-1.5 rounded-full bg-sand" /></div>
        <div className="flex items-center justify-between px-5 py-3 border-b border-line">
          <h3 className="font-display font-bold text-lg text-navy leading-snug">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="w-11 h-11 rounded-full bg-cream flex items-center justify-center text-navy shrink-0"><Icon n="x" s={20} /></button>
        </div>
        <div className="sheet-scroll px-5 py-4 safe-b">{children}</div>
      </div>
    </div>
  )
}
export const Field = ({ label, children }) => (
  <label className="block mb-3.5"><span className="block text-sm font-bold text-navy mb-1.5">{label}</span>{children}</label>
)
export const Btn = ({ children, onClick, variant = 'primary', cls = '', type }) => (
  <button type={type || 'button'} onClick={onClick} className={`min-h-[50px] px-5 rounded-2xl font-bold inline-flex items-center justify-center gap-2 ${variant === 'primary' ? 'bg-navy text-white shadow-lg shadow-navy/25' : variant === 'amber' ? 'bg-amber text-navy shadow-lg shadow-amber/30' : variant === 'ghost' ? 'bg-cream text-navy' : 'bg-white border border-line text-navy'} ${cls}`}>{children}</button>
)
export const Chip = ({ active, children, onClick }) => (
  <button onClick={onClick} className={`min-h-[44px] px-4 rounded-full font-bold text-sm whitespace-nowrap shrink-0 ${active ? 'bg-navy text-white' : 'bg-white border border-line text-muted'}`}>{children}</button>
)
export const Avatar = ({ name, size = 48 }) => (
  <div style={{ width: size, height: size }} className="rounded-2xl bg-navy text-amber2 font-display font-bold flex items-center justify-center shrink-0 text-lg">{(name || '?').trim()[0]}</div>
)
export const Empty = ({ text }) => (
  <div className="text-center py-12 px-6"><div className="w-16 h-16 mx-auto rounded-3xl bg-cream flex items-center justify-center text-amber mb-3"><Icon n="inbox" s={30} /></div><p className="text-muted font-semibold">{text}</p></div>
)

export const TOUR = [
  { id: 'admission', bn: 'ভর্তি ফরম জমা দাও', en: 'Submit an admission form' },
  { id: 'approve', bn: 'Admin থেকে approve করো', en: 'Approve it as Admin' },
  { id: 'fee', bn: 'একটা ফি আদায় করো', en: 'Collect a fee payment' },
  { id: 'attendance', bn: 'Teacher হিসেবে হাজিরা ও নম্বর দাও', en: 'Teacher: attendance + marks' },
  { id: 'parent', bn: 'Parent view-তে result ও due দেখো', en: 'Parent: see result + due' },
]
export function TourStrip({ tour, lang }) {
  const [open, setOpen] = useState(false)
  const done = TOUR.filter(s => tour[s.id]).length
  return (
    <div className="bg-amberbg border border-sand rounded-3xl px-4 py-3 mb-4">
      <button className="w-full flex items-center gap-3 min-h-[44px]" onClick={() => setOpen(!open)}>
        <span className="w-9 h-9 rounded-xl bg-amber text-navy flex items-center justify-center shrink-0"><Icon n="spark" s={18} /></span>
        <span className="font-bold text-navy text-left flex-1">{lang === 'bn' ? 'Guided tour' : 'Guided tour'} · {lang === 'bn' ? bnNum(done) + '/' + bnNum(5) : done + '/5'}</span>
        <span className="flex-1 h-2 rounded-full bg-sand overflow-hidden hidden sm:block"><span className="block h-full bg-amber rounded-full transition-all" style={{ width: (done / 5 * 100) + '%' }} /></span>
        <span className="text-muted font-bold text-xl leading-none">{open ? '−' : '+'}</span>
      </button>
      {open && <ol className="mt-2 space-y-1.5">{TOUR.map((s, i) => (
        <li key={s.id} className={`flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-sm font-semibold ${tour[s.id] ? 'bg-white text-good' : 'bg-white/60 text-muted'}`}>
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${tour[s.id] ? 'bg-good text-white' : 'bg-cream text-navy'}`}>{tour[s.id] ? <Icon n="check" s={13} /> : (lang === 'bn' ? bnNum(i + 1) : i + 1)}</span>
          {lang === 'bn' ? s.bn : s.en}
        </li>))}</ol>}
    </div>
  )
}


export function ConceptBar({ ctx, setLang, resetDemo }) {
  const { lang, t } = ctx
  return (
    <div className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-2 flex-wrap">
        <span className="text-[13px] font-bold text-amber2">{t('Concept Project · Sample data', 'Concept Project · Sample data')}</span>
        <span className="text-[12px] sm:text-[13px] text-white/85">Concept demo by <a className="underline font-bold text-white" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></span>
        <span className="flex-1" />
        <button onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')} className="min-h-[38px] px-3.5 rounded-full bg-white/10 font-bold text-sm">{lang === 'bn' ? 'English' : 'বাংলা'}</button>
        <button onClick={resetDemo} className="min-h-[38px] px-3.5 rounded-full bg-amber text-navy font-bold text-sm">Reset</button>
      </div>
    </div>
  )
}

export function StatCard({ label, value, sub, accent }) {
  return (
    <div className="bg-card border border-line rounded-3xl p-4 shadow-sm">
      <p className="text-[13px] font-bold text-muted">{label}</p>
      <p className={`font-display font-bold text-[26px] leading-tight mt-1 ${accent ? 'text-amber' : 'text-navy'}`}>{value}</p>
      {sub && <p className="text-xs text-faint font-semibold mt-0.5">{sub}</p>}
    </div>
  )
}
export function SectionTitle({ children, action }) {
  return <div className="flex items-center justify-between gap-3 mt-7 mb-3"><h3 className="font-display font-bold text-xl text-navy leading-snug">{children}</h3>{action}</div>
}

export function NoticeList({ ctx, limit }) {
  const { store, t } = ctx
  const list = limit ? store.notices.slice(0, limit) : store.notices
  if (!list.length) return <Empty text={t('কোনো নোটিশ নেই', 'No notices')} />
  return <div className="space-y-2.5">{list.map(n => (
    <div key={n.id} className="bg-card border border-line rounded-3xl p-4 shadow-sm flex gap-3">
      <span className="w-11 h-11 rounded-2xl bg-amberbg text-amber flex items-center justify-center shrink-0"><Icon n="bell" s={20} /></span>
      <div className="min-w-0">
        <p className="font-bold text-navy leading-snug">{n.title} {n.pinned && <span className="text-[11px] bg-amber text-navy px-2 py-0.5 rounded-full align-middle">{t('গুরুত্বপূর্ণ', 'Pinned')}</span>}</p>
        <p className="text-sm text-muted mt-0.5 leading-relaxed">{n.body}</p>
        <p className="text-xs text-faint font-bold mt-1.5">{n.date}</p>
      </div>
    </div>
  ))}</div>
}

export function ResultCard({ ctx, student }) {
  const { store, lang, t } = ctx
  const r = resultOf(store.marks[student.id] || {}, SUBJECTS)
  const merit = meritList(store.students.filter(s => s.classId === student.classId), store.marks, SUBJECTS).find(m => m.student.id === student.id)
  return (
    <div className="print-area bg-card border border-line rounded-[26px] shadow-sm overflow-hidden mt-4">
      <div className="bg-navy text-white p-5 pattern text-center">
        <p className="font-display font-bold text-xl">{lang === 'bn' ? store.institution.name : store.institution.nameEn}</p>
        <p className="text-white/70 text-sm font-semibold">{store.institution.address} · {store.institution.year}</p>
        <p className="inline-block bg-amber text-navy font-bold text-sm px-4 py-1.5 rounded-full mt-3">{t('অগ্রগতি প্রতিবেদন', 'Progress report')}</p>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3.5">
          <Avatar name={student.nameBn} size={56} />
          <div className="min-w-0">
            <p className="font-display font-bold text-navy text-xl leading-snug truncate">{lang === 'bn' ? student.nameBn : student.name}</p>
            <p className="text-sm text-muted font-semibold">{className(student.classId, lang)} · {t('রোল', 'Roll')} {lang === 'bn' ? bnNum(student.roll) : student.roll} · {t('অভিভাবক', 'Guardian')}: {student.guardian}</p>
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-line overflow-hidden">
          <div className="grid grid-cols-[1fr_64px_56px_64px] bg-cream px-4 py-2.5 text-[13px] font-bold text-navy">
            <span>{t('বিষয়', 'Subject')}</span><span className="text-center">{t('নম্বর', 'Marks')}</span><span className="text-center">{t('গ্রেড', 'Grade')}</span><span className="text-center">{t('পয়েন্ট', 'Point')}</span>
          </div>
          {r.rows.map(row => (
            <div key={row.subject.id} className="grid grid-cols-[1fr_64px_56px_64px] px-4 py-2.5 border-t border-line items-center">
              <span className="font-semibold text-navy">{lang === 'bn' ? row.subject.name : row.subject.en}</span>
              <span className="text-center font-bold">{row.marks ?? '—'}</span>
              <span className={`text-center font-display font-bold ${row.grade === 'F' ? 'text-bad' : 'text-amber'}`}>{row.grade}</span>
              <span className="text-center font-semibold text-muted">{row.marks === null ? '—' : row.point.toFixed(1)}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2.5 mt-4 text-center">
          {[[t('মোট নম্বর', 'Total'), r.total], ['GPA', r.gpa.toFixed(2)], [t('মেধাক্রম', 'Merit'), merit ? (lang === 'bn' ? bnNum(merit.merit) : merit.merit) : '—']].map(([l, v]) => (
            <div key={l} className="bg-amberbg border border-sand rounded-2xl py-3 px-1"><p className="text-[11px] font-bold text-muted">{l}</p><p className="font-display font-bold text-xl text-navy">{v}</p></div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-dashed border-line">
          <p className="text-[13px] text-muted font-semibold">{t('হাজিরা', 'Attendance')} {studentAttendancePct(store.attendance, student.id)}%</p>
          <button onClick={() => window.print()} className="min-h-[46px] px-4 rounded-full bg-navy text-white font-bold text-sm">{t('Print করো', 'Print')}</button>
        </div>
        <p className="text-center text-[13px] text-faint font-semibold mt-4">Software by <span className="text-navy font-bold">Abdullah Al Hadi</span> · Noor Academy ERP demo · Sample data</p>
      </div>
    </div>
  )
}
