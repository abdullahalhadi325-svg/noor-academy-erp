import React, { useEffect, useState } from 'react'
import { CLASSES, SUBJECTS, seedState } from './lib/data.js'
import { taka, bnNum, validBdPhone, resultOf } from './lib/calc.js'
import { Icon, Btn, Chip, Avatar, Field, inp, TourStrip, ConceptBar, today, monthNow, className } from './ui.jsx'
import { NAV, BOTTOM, Dashboard, Admissions, Students, Attendance, Fees, Exams, Routine, Lms, Settings } from './views.jsx'
import { SheetRenderer } from './sheets.jsx'
const STORE_KEY = 'noor-academy-v1'
const TOUR_KEY = 'noor-tour-v1'
export default function App() {
  const [store, setStore] = useState(() => {
    try { const raw = localStorage.getItem(STORE_KEY); if (raw) return JSON.parse(raw) } catch (e) { /* fresh seed */ }
    return seedState()
  })
  const [tour, setTour] = useState(() => { try { return JSON.parse(localStorage.getItem(TOUR_KEY)) || {} } catch (e) { return {} } })
  const [lang, setLang] = useState(() => localStorage.getItem('noor-lang') || 'bn')
  const [role, setRole] = useState(null)
  const [tab, setTab] = useState('dashboard')
  const [sheet, setSheet] = useState(null)
  const [toast, setToast] = useState('')
  const t = (bn, en) => lang === 'bn' ? bn : en

  useEffect(() => { localStorage.setItem(STORE_KEY, JSON.stringify(store)) }, [store])
  useEffect(() => { localStorage.setItem(TOUR_KEY, JSON.stringify(tour)) }, [tour])
  useEffect(() => { localStorage.setItem('noor-lang', lang) }, [lang])
  useEffect(() => { window.scrollTo({ top: 0 }) }, [tab, role])

  const update = fn => setStore(prev => { const d = structuredClone(prev); fn(d); return d })
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(''), 3200) }
  const tick = id => setTour(prev => prev[id] ? prev : { ...prev, [id]: true })
  const resetDemo = () => { setStore(seedState()); setTour({}); setRole(null); setTab('dashboard'); showToast(t('Demo reset হয়েছে, sample data ফিরে এসেছে', 'Demo reset to sample data')) }
  const enter = (r, tb) => { setRole(r); setTab(tb || 'dashboard'); if (r === 'parent') tick('parent') }
  const ctx = { store, update, lang, t, showToast, setSheet, role, setTab, tick, enter }

  return (
    <div className="min-h-dvh">
      {role === null
        ? <Landing ctx={ctx} tour={tour} setLang={setLang} resetDemo={resetDemo} />
        : <Shell ctx={ctx} tour={tour} tab={tab} setTab={setTab} setRole={setRole} setLang={setLang} resetDemo={resetDemo} />}
      {sheet && <SheetRenderer sheet={sheet} ctx={ctx} close={() => setSheet(null)} />}
      {toast && <div className="fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-[60] bg-navy text-white font-bold px-5 py-3.5 rounded-2xl shadow-2xl toastin max-w-[92vw] text-center">{toast}</div>}
    </div>
  )
}

function Landing({ ctx, tour, setLang, resetDemo }) {
  const { store, lang, t, enter, update, showToast, tick } = ctx
  const [form, setForm] = useState({ nameBn: '', name: '', classId: 'c6', guardian: '', phone: '', address: '' })
  const [err, setErr] = useState('')
  const [resultQ, setResultQ] = useState({ classId: 'c8', roll: '1' })
  const [resultOut, setResultOut] = useState(null)
  const inst = store.institution

  const submitAdmission = e => {
    e.preventDefault()
    if (!form.nameBn.trim() || !form.guardian.trim()) return setErr(t('শিক্ষার্থী ও অভিভাবকের নাম দাও', 'Student and guardian name required'))
    if (!validBdPhone(form.phone)) return setErr(t('সঠিক মোবাইল নম্বর দাও (01 দিয়ে শুরু, ১১ ডিজিট)', 'Enter a valid BD mobile number'))
    update(d => { d.admissions.unshift({ id: 'adm' + Date.now(), ...form, name: form.name || form.nameBn, status: 'pending', date: today() }) })
    tick('admission'); setErr('')
    setForm({ nameBn: '', name: '', classId: 'c6', guardian: '', phone: '', address: '' })
    showToast(t('ভর্তির আবেদন জমা হয়েছে! Admin থেকে approve করো', 'Admission submitted! Approve it as Admin'))
  }
  const searchResult = () => {
    const st = store.students.find(s => s.classId === resultQ.classId && s.roll === Number(resultQ.roll))
    if (!st) return setResultOut({ error: t('এই রোলের শিক্ষার্থী পাওয়া যায়নি', 'No student found for this roll') })
    if (!store.resultPublished) return setResultOut({ error: t('ফলাফল এখনো প্রকাশিত হয়নি', 'Result not published yet') })
    const r = resultOf(store.marks[st.id] || {}, SUBJECTS)
    setResultOut({ student: st, ...r })
  }

  const roles = [
    { id: 'admin', icon: 'shield', bn: 'Admin / অফিস', en: 'Admin / Office', descBn: 'ভর্তি, ফি, শিক্ষার্থী, সব ব্যবস্থাপনা', descEn: 'Admissions, fees, students, everything' },
    { id: 'teacher', icon: 'book', bn: 'শিক্ষক', en: 'Teacher', descBn: 'হাজিরা, নম্বর, রুটিন, LMS পাঠ', descEn: 'Attendance, marks, routine, LMS' },
    { id: 'parent', icon: 'users', bn: 'অভিভাবক', en: 'Parent', descBn: 'সন্তানের result, due, হাজিরা, পাঠ', descEn: 'Child result, due, attendance, lessons' },
  ]

  return (
    <div>
      <ConceptBar ctx={ctx} setLang={setLang} resetDemo={resetDemo} />
      <header className="sticky top-0 z-40 bg-ivory/92 backdrop-blur border-b border-line">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="w-11 h-11 arch bg-navy text-amber2 font-display font-bold text-xl flex items-center justify-center shrink-0">নূ</div>
          <div className="min-w-0">
            <p className="font-display font-bold text-navy text-lg leading-tight truncate">{lang === 'bn' ? inst.name : inst.nameEn}</p>
            <p className="text-xs text-muted font-semibold truncate">{t(inst.tagline, 'School & madrasa education together')}</p>
          </div>
          <span className="flex-1" />
          <a href="#admission" className="hidden sm:inline-flex min-h-[46px] px-5 rounded-2xl bg-amber text-navy font-bold items-center">{t('ভর্তি আবেদন', 'Apply for admission')}</a>
          <button onClick={() => enter('admin')} className="min-h-[46px] px-5 rounded-2xl bg-navy text-white font-bold">{t('Demo ঢুকো', 'Enter demo')}</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-16">
        <section className="mt-4 bg-navy text-white rounded-[30px] overflow-hidden ring-motif pattern rise">
          <div className="grid md:grid-cols-2">
            <div className="p-6 sm:p-10">
              <span className="inline-block bg-amber text-navy text-[13px] font-bold px-3.5 py-1.5 rounded-full mb-4">{t('Concept Project · Sample data', 'Concept Project · Sample data')}</span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.3]">{t('স্কুলের পুরো হিসাব,', 'The whole school,')}<br /><span className="text-amber2">{t('এক অ্যাপে।', 'in one app.')}</span></h1>
              <p className="mt-4 text-white/85 text-[17px] leading-relaxed">{t('ভর্তি, হাজিরা, মাসিক ফি, পরীক্ষার result, রুটিন আর online পাঠ — Admin, শিক্ষক আর অভিভাবক, তিনজনের জন্যই আলাদা সহজ view। এটা কোনো সাধারণ website না, চলমান management system।', 'Admission, attendance, monthly fees, exam results, routine and online lessons — separate easy views for Admin, Teacher and Parent. Not a static website, a working management system.')}</p>
              <div className="flex flex-wrap gap-2.5 mt-6">
                <button onClick={() => enter('admin')} className="min-h-[52px] px-6 rounded-2xl bg-amber text-navy font-bold shadow-lg shadow-amber/25">{t('Admin হিসেবে দেখো', 'View as Admin')}</button>
                <a href="#admission" className="min-h-[52px] px-6 rounded-2xl bg-white/10 border border-white/25 font-bold inline-flex items-center">{t('ভর্তি ফরম', 'Admission form')}</a>
              </div>
              <p className="mt-6 text-sm text-white/75">Concept demo by <a className="underline font-bold text-amber2" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a> · {t('ভেতরের প্রতিষ্ঠান ও তথ্য নমুনা', 'Institution and data inside are sample')}</p>
            </div>
            <div className="relative min-h-[260px]">
              <img src="/img/hero.webp" alt={t('শ্রেণিকক্ষে শিক্ষার্থীরা', 'Students in a classroom')} className="absolute inset-0 w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                {[t('ষষ্ঠ–দশম শ্রেণি', 'Class 6–10'), t('৬টি বিষয়', '6 subjects'), t('LMS পাঠ ও quiz', 'LMS + quiz')].map(x => (
                  <span key={x} className="bg-white/92 text-navy text-[13px] font-bold px-3 py-2 rounded-full">{x}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="mt-4"><TourStrip tour={tour} lang={lang} /></div>

        <section className="mt-2">
          <h2 className="font-display font-bold text-2xl text-navy leading-snug">{t('কার view দেখবে?', 'Whose view do you want?')}</h2>
          <p className="text-muted font-semibold mt-1">{t('Password লাগবে না। প্রতিটা role শুধু নিজের কাজই দেখতে পায়।', 'No password. Each role sees only its own work.')}</p>
          <div className="grid sm:grid-cols-3 gap-3 mt-4">
            {roles.map(r => (
              <button key={r.id} onClick={() => enter(r.id)} className="card-hover text-left bg-card border border-line rounded-3xl p-5 shadow-sm">
                <span className="w-12 h-12 rounded-2xl bg-amberbg text-amber flex items-center justify-center mb-3"><Icon n={r.icon} s={24} /></span>
                <span className="font-display font-bold text-navy text-lg block leading-snug">{lang === 'bn' ? r.bn : r.en}</span>
                <span className="text-muted text-sm font-semibold block mt-1">{lang === 'bn' ? r.descBn : r.descEn}</span>
                <span className="inline-flex items-center gap-1 text-amber font-bold text-sm mt-3">{t('ঢুকো', 'Enter')} <Icon n="chev" s={16} /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-4 mt-8">
          <div className="bg-card border border-line rounded-3xl p-5 sm:p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy flex items-center gap-2"><span className="text-amber"><Icon n="bell" /></span>{t('নোটিশ বোর্ড', 'Notice board')}</h3>
            <div className="mt-4 space-y-3">
              {store.notices.slice(0, 4).map(n => (
                <div key={n.id} className="bg-ivory border border-line rounded-2xl p-4">
                  <p className="font-bold text-navy leading-snug">{n.title} {n.pinned && <span className="text-[11px] bg-amber text-navy px-2 py-0.5 rounded-full align-middle ml-1">{t('গুরুত্বপূর্ণ', 'Pinned')}</span>}</p>
                  <p className="text-sm text-muted mt-1 leading-relaxed">{n.body}</p>
                  <p className="text-xs text-faint font-bold mt-2">{n.date}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl overflow-hidden border border-line shadow-sm relative min-h-[190px]">
              <img src="/img/classroom.webp" alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 to-transparent" />
              <div className="relative p-5 mt-20 text-white">
                <p className="font-display font-bold text-xl leading-snug">{t('শ্রেণি ও বিভাগ', 'Classes & departments')}</p>
                <div className="flex flex-wrap gap-2 mt-3">{CLASSES.map(c => <span key={c.id} className="bg-white/92 text-navy text-[13px] font-bold px-3 py-1.5 rounded-full">{lang === 'bn' ? c.name : c.en} · {taka(store.feeStructure[c.id])}{t('/মাস', '/mo')}</span>)}</div>
              </div>
            </div>
            <div className="bg-navy text-white rounded-3xl p-5 sm:p-6 pattern">
              <h3 className="font-display font-bold text-xl flex items-center gap-2"><span className="text-amber2"><Icon n="award" /></span>{t('ফলাফল খোঁজো', 'Search result')}</h3>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <select className={inp + ' text-ink'} value={resultQ.classId} onChange={e => setResultQ({ ...resultQ, classId: e.target.value })}>
                  {CLASSES.map(c => <option key={c.id} value={c.id}>{lang === 'bn' ? c.name : c.en}</option>)}
                </select>
                <input className={inp + ' text-ink'} inputMode="numeric" placeholder={t('রোল নম্বর', 'Roll number')} value={resultQ.roll} onChange={e => setResultQ({ ...resultQ, roll: e.target.value })} />
              </div>
              <button onClick={searchResult} className="mt-3 w-full min-h-[52px] rounded-2xl bg-amber text-navy font-bold">{t('Result দেখো', 'View result')}</button>
              {resultOut && (resultOut.error
                ? <p className="mt-3 bg-white/10 rounded-2xl px-4 py-3 font-semibold">{resultOut.error}</p>
                : <div className="mt-3 bg-white text-ink rounded-2xl px-4 py-3.5">
                    <p className="font-bold text-navy">{lang === 'bn' ? resultOut.student.nameBn : resultOut.student.name} · {className(resultOut.student.classId, lang)} · {t('রোল', 'Roll')} {lang === 'bn' ? bnNum(resultOut.student.roll) : resultOut.student.roll}</p>
                    <p className="font-display font-bold text-2xl text-navy mt-1">GPA {resultOut.gpa.toFixed(2)} <span className="text-base text-muted font-body font-bold">· {t('মোট', 'Total')} {resultOut.total}</span></p>
                  </div>)}
            </div>
          </div>
        </section>

        <section id="admission" className="mt-8 grid md:grid-cols-5 gap-4 scroll-mt-24">
          <div className="md:col-span-2 rounded-3xl overflow-hidden relative min-h-[240px] border border-line">
            <img src="/img/study.webp" alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
            <div className="relative p-6 mt-28 text-white">
              <h3 className="font-display font-bold text-2xl leading-snug">{t('ভর্তি চলছে', 'Admission open')}</h3>
              <p className="text-white/85 font-semibold mt-1">{t('ফরম জমা দিলে Admin panel-এ আবেদন যাবে। Approve হলেই শিক্ষার্থী ও ফি invoice তৈরি হবে।', 'Submit the form and it lands in the Admin panel. Approval creates the student and fee invoice.')}</p>
            </div>
          </div>
          <form onSubmit={submitAdmission} className="md:col-span-3 bg-card border border-line rounded-3xl p-5 sm:p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy">{t('ভর্তি আবেদন ফরম', 'Admission application')}</h3>
            <div className="grid sm:grid-cols-2 gap-x-4 mt-4">
              <Field label={t('শিক্ষার্থীর নাম (বাংলা)', 'Student name (Bangla)')}><input className={inp} value={form.nameBn} onChange={e => setForm({ ...form, nameBn: e.target.value })} placeholder="ইউসুফ আলী" /></Field>
              <Field label={t('শিক্ষার্থীর নাম (English)', 'Student name (English)')}><input className={inp} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Yusuf Ali" /></Field>
              <Field label={t('শ্রেণি', 'Class')}><select className={inp} value={form.classId} onChange={e => setForm({ ...form, classId: e.target.value })}>{CLASSES.map(c => <option key={c.id} value={c.id}>{lang === 'bn' ? c.name : c.en}</option>)}</select></Field>
              <Field label={t('অভিভাবকের নাম', 'Guardian name')}><input className={inp} value={form.guardian} onChange={e => setForm({ ...form, guardian: e.target.value })} /></Field>
              <Field label={t('মোবাইল নম্বর', 'Mobile number')}><input className={inp} type="tel" inputMode="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="01712345678" /></Field>
              <Field label={t('ঠিকানা', 'Address')}><input className={inp} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></Field>
            </div>
            {err && <p className="bg-red-50 text-bad font-bold rounded-2xl px-4 py-3 mb-3">{err}</p>}
            <Btn type="submit" variant="amber" cls="w-full">{t('আবেদন জমা দাও', 'Submit application')}</Btn>
          </form>
        </section>

        <footer className="mt-10 bg-navy text-white rounded-3xl p-6 pattern">
          <p className="font-display font-bold text-lg">{lang === 'bn' ? inst.name : inst.nameEn} · {t('Concept Project', 'Concept Project')}</p>
          <p className="text-white/75 font-semibold mt-1">{t('এটি একটি নমুনা প্রতিষ্ঠান, আসল ভর্তি বা পেমেন্ট এখানে হয় না। তথ্য এই browser-এই থাকে।', 'Sample institution. No real admission or payment happens here. Data stays in this browser.')}</p>
          <p className="mt-4 font-bold">Designed &amp; Developed by <a className="underline text-amber2" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></p>
        </footer>
      </main>
    </div>
  )
}

function Shell({ ctx, tour, tab, setTab, setRole, setLang, resetDemo }) {
  const { store, lang, t, role, setSheet } = ctx
  const nav = NAV[role]
  const allowed = nav.map(n => n[0])
  const active = allowed.includes(tab) ? tab : 'dashboard'
  const roleLabel = { admin: t('Admin / অফিস', 'Admin / Office'), teacher: t('শিক্ষক', 'Teacher'), parent: t('অভিভাবক', 'Parent') }[role]
  const pending = store.admissions.filter(a => a.status === 'pending').length
  const views = { dashboard: Dashboard, admissions: Admissions, students: Students, attendance: Attendance, fees: Fees, exams: Exams, routine: Routine, lms: Lms, settings: Settings }
  const View = views[active]

  return (
    <div className="lg:flex min-h-dvh">
      <aside className="hidden lg:flex flex-col w-[264px] shrink-0 bg-navy text-white sticky top-0 h-dvh pattern">
        <div className="p-5 flex items-center gap-3">
          <div className="w-11 h-11 arch bg-amber text-navy font-display font-bold text-xl flex items-center justify-center">নূ</div>
          <div className="min-w-0">
            <p className="font-display font-bold leading-tight truncate">{lang === 'bn' ? store.institution.name : store.institution.nameEn}</p>
            <p className="text-xs text-white/65 font-semibold">{roleLabel} · Concept</p>
          </div>
        </div>
        <nav className="px-3 space-y-1 flex-1 overflow-y-auto">
          {nav.map(([id, icon, bn, en]) => (
            <button key={id} onClick={() => setTab(id)} className={`nav-hover w-full min-h-[50px] px-4 rounded-2xl flex items-center gap-3 font-bold text-left ${active === id ? 'bg-white text-navy shadow' : 'text-white/85'}`}>
              <Icon n={icon} s={21} /><span className="flex-1">{lang === 'bn' ? bn : en}</span>
              {id === 'admissions' && pending > 0 && <span className="bg-amber text-navy text-xs font-bold px-2 py-0.5 rounded-full">{pending}</span>}
            </button>
          ))}
        </nav>
        <div className="p-5 border-t border-white/12">
          <button onClick={() => setRole(null)} className="text-amber2 font-bold text-sm min-h-[44px]">{t('Role বদলাও / Landing', 'Switch role / Landing')}</button>
          <p className="text-[13px] text-white/70 font-semibold leading-relaxed">Designed &amp; Developed by <a className="underline text-amber2 font-bold" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></p>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <ConceptBar ctx={ctx} setLang={setLang} resetDemo={resetDemo} />
        <header className="lg:hidden sticky top-0 z-40 bg-ivory/94 backdrop-blur border-b border-line">
          <div className="px-4 py-2.5 flex items-center gap-3">
            <div className="w-10 h-10 arch bg-navy text-amber2 font-display font-bold flex items-center justify-center shrink-0">নূ</div>
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold text-navy leading-tight truncate">{nav.find(n => n[0] === active)?.[lang === 'bn' ? 2 : 3]}</p>
              <p className="text-xs text-muted font-semibold truncate">{lang === 'bn' ? store.institution.name : store.institution.nameEn} · {roleLabel}</p>
            </div>
            <button onClick={() => setRole(null)} className="min-h-[44px] px-3.5 rounded-full bg-cream text-navy font-bold text-sm shrink-0">{t('Role বদলাও', 'Switch')}</button>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 pt-4 pb-32 lg:pb-12">
          <TourStrip tour={tour} lang={lang} />
          <View ctx={ctx} />
          <footer className="lg:hidden mt-10 text-center">
            <p className="text-sm text-muted font-semibold">Designed &amp; Developed by <a className="underline text-navy font-bold" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></p>
            <p className="text-xs text-faint font-semibold mt-1">{t('Concept Project · Sample data · তথ্য এই browser-এ থাকে', 'Concept Project · Sample data · stays in this browser')}</p>
          </footer>
        </main>
      </div>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-card/97 backdrop-blur border-t border-line safe-b">
        <div className="grid grid-cols-5 px-1 pt-1.5 pb-1">
          {BOTTOM[role].map(id => {
            const item = nav.find(n => n[0] === id)
            const isCenter = role === 'admin' && id === 'attendance'
            return (
              <button key={id} onClick={() => setTab(id)} className={`relative min-h-[56px] rounded-2xl flex flex-col items-center justify-center gap-0.5 font-bold text-[11px] ${active === id ? 'text-navy' : 'text-faint'}`}>
                {isCenter
                  ? <span className={`w-12 h-12 -mt-6 rounded-full flex items-center justify-center shadow-lg border-4 border-ivory ${active === id ? 'bg-amber text-navy' : 'bg-navy text-amber2'}`}><Icon n={item[1]} s={22} /></span>
                  : <Icon n={item[1]} s={23} />}
                <span className="leading-none">{lang === 'bn' ? item[2] : item[3]}</span>
                {active === id && !isCenter && <span className="w-1.5 h-1.5 rounded-full bg-amber" />}
              </button>
            )
          })}
          <button onClick={() => setSheet({ type: 'more' })} className="min-h-[56px] rounded-2xl flex flex-col items-center justify-center gap-0.5 font-bold text-[11px] text-faint">
            <Icon n="more" s={23} /><span className="leading-none">{t('আরো', 'More')}</span>
            {role === 'admin' && pending > 0 && <span className="absolute top-1 right-[22%] bg-amber text-navy text-[10px] font-bold px-1.5 rounded-full">{pending}</span>}
          </button>
        </div>
      </nav>
    </div>
  )
}
