import React, { useState } from 'react'
import { CLASSES, SUBJECTS, PARENT_STUDENT_ID } from './lib/data.js'
import { taka, bnNum, gradeOf, resultOf, meritList, invoiceDue, invoiceStatus, feeTotals, attendanceSummary, studentAttendancePct, approveAdmission, nextRoll, quizScore } from './lib/calc.js'
import { Icon, Btn, Chip, Avatar, Empty, Field, inp, StatCard, SectionTitle, NoticeList, ResultCard, today, monthNow, className, subjectName } from './ui.jsx'
export const NAV = {
  admin: [
    ['dashboard', 'home', 'ড্যাশবোর্ড', 'Dashboard'], ['admissions', 'inbox', 'ভর্তি আবেদন', 'Admissions'],
    ['students', 'users', 'শিক্ষার্থী', 'Students'], ['attendance', 'check', 'হাজিরা', 'Attendance'],
    ['fees', 'wallet', 'ফি ও বকেয়া', 'Fees & due'], ['exams', 'award', 'পরীক্ষা ও result', 'Exams & results'],
    ['routine', 'calendar', 'রুটিন ও নোটিশ', 'Routine & notices'], ['lms', 'book', 'LMS পাঠ', 'LMS lessons'],
    ['settings', 'settings', 'সেটিংস', 'Settings'],
  ],
  teacher: [
    ['dashboard', 'home', 'ড্যাশবোর্ড', 'Dashboard'], ['attendance', 'check', 'হাজিরা', 'Attendance'],
    ['exams', 'award', 'নম্বর ও result', 'Marks & results'], ['routine', 'calendar', 'রুটিন ও নোটিশ', 'Routine & notices'],
    ['lms', 'book', 'LMS পাঠ', 'LMS lessons'],
  ],
  parent: [
    ['dashboard', 'home', 'আমার সন্তান', 'My child'], ['fees', 'wallet', 'ফি ও বকেয়া', 'Fees & due'],
    ['exams', 'award', 'Result', 'Result'], ['routine', 'calendar', 'রুটিন ও নোটিশ', 'Routine & notices'],
    ['lms', 'book', 'পাঠ ও quiz', 'Lessons & quiz'],
  ],
}
export const BOTTOM = {
  admin: ['dashboard', 'students', 'attendance', 'fees'],
  teacher: ['dashboard', 'attendance', 'exams', 'lms'],
  parent: ['dashboard', 'fees', 'exams', 'lms'],
}

export function Dashboard({ ctx }) {
  const { store, lang, t, role, setTab, setSheet } = ctx
  const ids = store.students.map(s => s.id)
  const att = attendanceSummary(store.attendance[today()] || {}, ids)
  const monthInvoices = store.invoices.filter(i => i.month === monthNow())
  const fees = feeTotals(monthInvoices)
  const pending = store.admissions.filter(a => a.status === 'pending')
  const days = Object.keys(store.attendance).sort().slice(-5)
  const child = store.students.find(s => s.id === PARENT_STUDENT_ID)
  const childDue = feeTotals(store.invoices.filter(i => i.studentId === child.id)).due
  const childResult = resultOf(store.marks[child.id] || {}, SUBJECTS)
  const dayNames = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার']
  const todayName = dayNames[new Date().getDay()]
  const todayRoutine = (store.routine[child.classId] || []).find(d => d.day === todayName)

  if (role === 'parent') return (
    <div className="rise">
      <section className="bg-navy text-white rounded-[28px] p-6 pattern ring-motif">
        <div className="flex items-center gap-4">
          <Avatar name={child.nameBn} size={60} />
          <div className="min-w-0">
            <p className="text-amber2 text-[13px] font-bold">{t('আমার সন্তান', 'My child')}</p>
            <h2 className="font-display font-bold text-2xl leading-snug truncate">{lang === 'bn' ? child.nameBn : child.name}</h2>
            <p className="text-white/75 font-semibold text-sm">{className(child.classId, lang)} · {t('রোল', 'Roll')} {lang === 'bn' ? bnNum(child.roll) : child.roll} · {t('অভিভাবক', 'Guardian')}: {child.guardian}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 mt-5">
          {[[t('বকেয়া ফি', 'Fee due'), taka(childDue)], [t('হাজিরা', 'Attendance'), (lang === 'bn' ? bnNum(studentAttendancePct(store.attendance, child.id)) : studentAttendancePct(store.attendance, child.id)) + '%'], ['GPA', store.resultPublished ? childResult.gpa.toFixed(2) : '—']].map(([l, v]) => (
            <div key={l} className="bg-white/10 border border-white/15 rounded-2xl px-3 py-3"><p className="text-xs font-bold text-white/70">{l}</p><p className="font-display font-bold text-xl text-amber2 leading-tight">{v}</p></div>
          ))}
        </div>
      </section>
      <div className="grid grid-cols-4 gap-2.5 mt-4">
        {[['fees', 'wallet', t('ফি দাও', 'Pay fee')], ['exams', 'award', t('Result', 'Result')], ['routine', 'calendar', t('রুটিন', 'Routine')], ['lms', 'book', t('পাঠ', 'Lessons')]].map(([tab, icon, label]) => (
          <button key={tab} onClick={() => setTab(tab)} className="card-hover bg-card border border-line rounded-3xl py-4 flex flex-col items-center gap-2 font-bold text-navy text-sm shadow-sm">
            <span className="w-11 h-11 rounded-2xl bg-amberbg text-amber flex items-center justify-center"><Icon n={icon} /></span>{label}
          </button>
        ))}
      </div>
      <SectionTitle>{t('আজকের রুটিন', "Today's routine")} · {todayName}</SectionTitle>
      {todayRoutine
        ? <div className="bg-card border border-line rounded-3xl divide-y divide-line shadow-sm">{todayRoutine.periods.map((p, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3"><span className="font-bold text-amber w-14 shrink-0">{p.time}</span><span className="font-bold text-navy flex-1">{subjectName(p.subjectId, lang)}</span><span className="text-sm text-muted font-semibold">{store.teachers.find(x => x.id === p.teacherId)?.nameBn}</span></div>
          ))}</div>
        : <Empty text={t('আজ ছুটির দিন, রুটিন নেই', 'Holiday today, no routine')} />}
      <SectionTitle>{t('নোটিশ', 'Notices')}</SectionTitle>
      <NoticeList ctx={ctx} limit={3} />
    </div>
  )

  return (
    <div className="rise">
      <section className="bg-navy text-white rounded-[28px] p-6 pattern ring-motif">
        <p className="text-amber2 text-[13px] font-bold">{store.institution.year} · {t('আজকের চিত্র', "Today at a glance")}</p>
        <h2 className="font-display font-bold text-[28px] leading-snug mt-1">{role === 'teacher' ? t('আসসালামু আলাইকুম, শিক্ষক', 'Assalamu alaikum, Teacher') : t('অফিস ড্যাশবোর্ড', 'Office dashboard')}</h2>
        <div className="grid grid-cols-3 gap-2.5 mt-5">
          {[[t('মোট শিক্ষার্থী', 'Students'), lang === 'bn' ? bnNum(store.students.length) : store.students.length],
            [t('আজকের হাজিরা', 'Attendance today'), (lang === 'bn' ? bnNum(att.pct) : att.pct) + '%'],
            [t('এ মাসে আদায়', 'Collected this month'), taka(fees.collected)]].map(([l, v]) => (
            <div key={l} className="bg-white/10 border border-white/15 rounded-2xl px-3 py-3 min-w-0"><p className="text-[11px] sm:text-xs font-bold text-white/70 leading-tight">{l}</p><p className="font-display font-bold text-[19px] sm:text-2xl text-amber2 leading-tight truncate">{v}</p></div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-4 gap-2.5 mt-4">
        {(role === 'admin'
          ? [['admissions', 'inbox', t('ভর্তি', 'Admissions')], ['attendance', 'check', t('হাজিরা', 'Attendance')], ['fees', 'wallet', t('ফি আদায়', 'Collect fee')], ['exams', 'award', t('Result', 'Results')]]
          : [['attendance', 'check', t('হাজিরা', 'Attendance')], ['exams', 'award', t('নম্বর', 'Marks')], ['routine', 'calendar', t('রুটিন', 'Routine')], ['lms', 'book', t('LMS পাঠ', 'LMS')]]
        ).map(([tab, icon, label]) => (
          <button key={tab} onClick={() => setTab(tab)} className="card-hover bg-card border border-line rounded-3xl py-4 px-1 flex flex-col items-center gap-2 font-bold text-navy text-[13px] shadow-sm">
            <span className="w-11 h-11 rounded-2xl bg-amberbg text-amber flex items-center justify-center"><Icon n={icon} /></span>{label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
        <StatCard label={t('এ মাসে বকেয়া', 'Due this month')} value={taka(fees.due)} sub={t('সব শিক্ষার্থী মিলিয়ে', 'All students combined')} accent />
        <StatCard label={t('অপেক্ষমাণ ভর্তি আবেদন', 'Pending admissions')} value={lang === 'bn' ? bnNum(pending.length) : pending.length} sub={t('Approve বাকি', 'Waiting approval')} />
        <StatCard label={t('শিক্ষক', 'Teachers')} value={lang === 'bn' ? bnNum(store.teachers.length) : store.teachers.length} sub={t('৬টি বিষয়ে', 'Across 6 subjects')} />
        <StatCard label={t('আজ অনুপস্থিত', 'Absent today')} value={lang === 'bn' ? bnNum(att.absent) : att.absent} sub={t('দেরি', 'Late') + ' ' + (lang === 'bn' ? bnNum(att.late) : att.late)} />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="bg-card border border-line rounded-3xl p-5 shadow-sm">
          <h3 className="font-display font-bold text-navy">{t('গত ৫ দিনের হাজিরা', 'Attendance, last 5 days')}</h3>
          <div className="flex items-end gap-3 h-32 mt-4">
            {days.map(d => {
              const s = attendanceSummary(store.attendance[d], ids)
              return (
                <div key={d} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-xs font-bold text-navy">{s.pct}%</span>
                  <div className="w-full max-w-[44px] rounded-t-xl bg-navy relative overflow-hidden" style={{ height: Math.max(8, s.pct) + '%' }}>
                    <div className="absolute top-0 inset-x-0 h-1.5 bg-amber" />
                  </div>
                  <span className="text-[11px] text-faint font-bold">{d.slice(8)}/{d.slice(5, 7)}</span>
                </div>
              )
            })}
          </div>
        </div>
        <div className="bg-card border border-line rounded-3xl p-5 shadow-sm">
          <h3 className="font-display font-bold text-navy">{t('এ মাসের ফি', 'Fees this month')}</h3>
          <div className="mt-5 space-y-4">
            {[[t('আদায় হয়েছে', 'Collected'), fees.collected, 'bg-navy'], [t('বকেয়া আছে', 'Still due'), fees.due, 'bg-amber']].map(([l, v, cls]) => (
              <div key={l}>
                <div className="flex justify-between font-bold text-sm"><span className="text-muted">{l}</span><span className="text-navy">{taka(v)}</span></div>
                <div className="h-3.5 rounded-full bg-cream mt-1.5 overflow-hidden"><div className={`h-full rounded-full ${cls}`} style={{ width: (fees.billed ? Math.round(v / fees.billed * 100) : 0) + '%' }} /></div>
              </div>
            ))}
            <p className="text-sm text-muted font-semibold">{t('মোট বিল', 'Total billed')} {taka(fees.billed)} · {fees.billed ? Math.round(fees.collected / fees.billed * 100) : 0}% {t('আদায়', 'collected')}</p>
          </div>
        </div>
      </div>

      {role === 'admin' && pending.length > 0 && <>
        <SectionTitle action={<button onClick={() => setTab('admissions')} className="text-amber font-bold min-h-[44px]">{t('সব দেখো', 'View all')}</button>}>{t('নতুন ভর্তি আবেদন', 'New admission applications')}</SectionTitle>
        <div className="space-y-2.5">{pending.slice(0, 3).map(a => (
          <button key={a.id} onClick={() => setTab('admissions')} className="w-full text-left bg-card border border-line rounded-3xl p-4 flex items-center gap-3 shadow-sm card-hover">
            <Avatar name={a.nameBn} /><span className="flex-1 min-w-0"><span className="font-bold text-navy block truncate">{lang === 'bn' ? a.nameBn : a.name}</span><span className="text-sm text-muted font-semibold">{className(a.classId, lang)} · {a.phone}</span></span>
            <span className="bg-amberbg text-amber text-xs font-bold px-2.5 py-1.5 rounded-full">{t('অপেক্ষমাণ', 'Pending')}</span>
          </button>
        ))}</div>
      </>}
      <SectionTitle>{t('নোটিশ বোর্ড', 'Notice board')}</SectionTitle>
      <NoticeList ctx={ctx} limit={3} />
    </div>
  )
}

export function Admissions({ ctx }) {
  const { store, lang, t, update, showToast, tick } = ctx
  const pending = store.admissions.filter(a => a.status === 'pending')
  const done = store.admissions.filter(a => a.status !== 'pending')
  const approve = a => {
    const roll = nextRoll(store.students, a.classId)
    const { student, invoice } = approveAdmission(a, { studentId: 's' + Date.now(), invoiceId: 'inv' + Date.now(), roll, monthlyFee: store.feeStructure[a.classId], month: monthNow() })
    update(d => {
      d.students.push(student); d.invoices.push(invoice)
      const app = d.admissions.find(x => x.id === a.id); app.status = 'approved'; app.roll = roll
    })
    tick('approve')
    showToast(t(`Approve হয়েছে! রোল ${bnNum(roll)}, ফি invoice ${taka(invoice.amount)} তৈরি`, `Approved! Roll ${roll}, fee invoice ${taka(invoice.amount)} created`))
  }
  const reject = a => { update(d => { d.admissions.find(x => x.id === a.id).status = 'rejected' }); showToast(t('আবেদন বাতিল করা হয়েছে', 'Application rejected')) }
  return (
    <div className="rise">
      <h2 className="font-display font-bold text-2xl text-navy">{t('ভর্তি আবেদন', 'Admission applications')}</h2>
      <p className="text-muted font-semibold mt-1">{t('Approve করলেই শিক্ষার্থী তৈরি হবে, রোল পাবে, আর মাসিক ফি invoice যাবে।', 'Approving creates the student, assigns a roll, and raises the monthly fee invoice.')}</p>
      <SectionTitle>{t('অপেক্ষমাণ', 'Pending')} ({lang === 'bn' ? bnNum(pending.length) : pending.length})</SectionTitle>
      {!pending.length && <Empty text={t('অপেক্ষমাণ আবেদন নেই। Landing থেকে ফরম জমা দিয়ে দেখো।', 'No pending applications. Submit the landing form to try.')} />}
      <div className="space-y-3">{pending.map(a => (
        <div key={a.id} className="bg-card border border-line rounded-3xl p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Avatar name={a.nameBn} size={52} />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-navy text-lg leading-snug truncate">{lang === 'bn' ? a.nameBn : a.name}</p>
              <p className="text-sm text-muted font-semibold">{className(a.classId, lang)} · {t('অভিভাবক', 'Guardian')}: {a.guardian}</p>
              <p className="text-sm text-muted font-semibold flex items-center gap-1.5 mt-0.5"><Icon n="phone" s={14} />{a.phone} · {a.date}</p>
            </div>
            <span className="bg-amberbg text-amber text-xs font-bold px-2.5 py-1.5 rounded-full shrink-0">{taka(store.feeStructure[a.classId])}{t('/মাস', '/mo')}</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 mt-4">
            <Btn variant="amber" onClick={() => approve(a)}><Icon n="check" s={18} />{t('Approve করো', 'Approve')}</Btn>
            <Btn variant="ghost" onClick={() => reject(a)}>{t('বাতিল', 'Reject')}</Btn>
          </div>
        </div>
      ))}</div>
      {done.length > 0 && <>
        <SectionTitle>{t('সিদ্ধান্ত হয়েছে', 'Decided')}</SectionTitle>
        <div className="space-y-2.5">{done.map(a => (
          <div key={a.id} className="bg-card border border-line rounded-3xl px-4 py-3.5 flex items-center gap-3 shadow-sm">
            <Avatar name={a.nameBn} size={42} />
            <span className="flex-1 min-w-0"><span className="font-bold text-navy block truncate">{lang === 'bn' ? a.nameBn : a.name}</span><span className="text-sm text-muted font-semibold">{className(a.classId, lang)}{a.roll ? ' · ' + t('রোল', 'Roll') + ' ' + (lang === 'bn' ? bnNum(a.roll) : a.roll) : ''}</span></span>
            <span className={`text-xs font-bold px-2.5 py-1.5 rounded-full ${a.status === 'approved' ? 'bg-green-50 text-good' : 'bg-red-50 text-bad'}`}>{a.status === 'approved' ? t('ভর্তি হয়েছে', 'Admitted') : t('বাতিল', 'Rejected')}</span>
          </div>
        ))}</div>
      </>}
    </div>
  )
}

export function Students({ ctx }) {
  const { store, lang, t, role, setSheet } = ctx
  const [mode, setMode] = useState('students')
  const [q, setQ] = useState('')
  const [cls, setCls] = useState('all')
  const list = store.students
    .filter(s => cls === 'all' || s.classId === cls)
    .filter(s => (s.nameBn + s.name + s.phone).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => a.classId.localeCompare(b.classId) || a.roll - b.roll)
  const dueOf = id => feeTotals(store.invoices.filter(i => i.studentId === id && i.month === monthNow())).due
  return (
    <div className="rise">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display font-bold text-2xl text-navy">{t('শিক্ষার্থী ও শিক্ষক', 'Students & teachers')}</h2>
        {role === 'admin' && <Btn variant="amber" cls="!min-h-[48px]" onClick={() => setSheet({ type: mode === 'teachers' ? 'teacherForm' : 'studentForm' })}><Icon n="plus" s={18} />{t('যোগ করো', 'Add')}</Btn>}
      </div>
      <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
        {[['students', t('শিক্ষার্থী', 'Students')], ['teachers', t('শিক্ষক', 'Teachers')], ['classes', t('শ্রেণি', 'Classes')]].map(([id, label]) => (
          <Chip key={id} active={mode === id} onClick={() => setMode(id)}>{label}</Chip>
        ))}
      </div>

      {mode === 'students' && <>
        <div className="relative mt-3">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-faint"><Icon n="search" s={19} /></span>
          <input className={inp + ' !pl-11 !rounded-full shadow-sm'} placeholder={t('নাম বা মোবাইল দিয়ে খোঁজো', 'Search name or phone')} value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar pb-1">
          <Chip active={cls === 'all'} onClick={() => setCls('all')}>{t('সব শ্রেণি', 'All classes')}</Chip>
          {CLASSES.map(c => <Chip key={c.id} active={cls === c.id} onClick={() => setCls(c.id)}>{lang === 'bn' ? c.name : c.en}</Chip>)}
        </div>
        <p className="text-sm text-muted font-bold mt-3">{lang === 'bn' ? bnNum(list.length) : list.length} {t('জন শিক্ষার্থী', 'students')}</p>
        {!list.length && <Empty text={t('কেউ পাওয়া যায়নি', 'Nobody found')} />}
        <div className="grid sm:grid-cols-2 gap-2.5 mt-3">{list.map(s => {
          const due = dueOf(s.id)
          return (
            <button key={s.id} onClick={() => setSheet({ type: 'studentProfile', studentId: s.id })} className="card-hover text-left bg-card border border-line rounded-3xl p-4 flex items-center gap-3 shadow-sm">
              <Avatar name={s.nameBn} />
              <span className="flex-1 min-w-0">
                <span className="font-bold text-navy block truncate">{lang === 'bn' ? s.nameBn : s.name}</span>
                <span className="text-[13px] text-muted font-semibold block truncate">{className(s.classId, lang)} · {t('রোল', 'Roll')} {lang === 'bn' ? bnNum(s.roll) : s.roll} · {s.guardian}</span>
              </span>
              {due > 0
                ? <span className="text-right shrink-0"><span className="block text-[11px] font-bold text-faint">{t('বকেয়া', 'Due')}</span><span className="font-bold text-bad">{taka(due)}</span></span>
                : <span className="bg-green-50 text-good text-xs font-bold px-2.5 py-1.5 rounded-full shrink-0">{t('ফি পরিশোধ', 'Paid')}</span>}
            </button>
          )
        })}</div>
      </>}

      {mode === 'teachers' && <div className="grid sm:grid-cols-2 gap-2.5 mt-4">{store.teachers.map(tc => (
        <div key={tc.id} className="bg-card border border-line rounded-3xl p-4 flex items-center gap-3 shadow-sm">
          <Avatar name={tc.nameBn} />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-navy truncate">{lang === 'bn' ? tc.nameBn : tc.name}</p>
            <p className="text-[13px] text-muted font-semibold truncate">{tc.title} · {subjectName(tc.subjectId, lang)}</p>
            <p className="text-[13px] text-faint font-semibold flex items-center gap-1 mt-0.5"><Icon n="phone" s={13} />{tc.phone}</p>
          </div>
          {role === 'admin' && <button onClick={() => setSheet({ type: 'teacherForm', teacher: tc })} className="min-h-[44px] px-3.5 rounded-full bg-cream text-navy font-bold text-sm shrink-0">{t('Edit', 'Edit')}</button>}
        </div>
      ))}</div>}

      {mode === 'classes' && <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">{CLASSES.map(c => {
        const inClass = store.students.filter(s => s.classId === c.id)
        const att = attendanceSummary(store.attendance[today()] || {}, inClass.map(s => s.id))
        return (
          <div key={c.id} className="bg-navy text-white rounded-3xl p-5 pattern">
            <p className="font-display font-bold text-xl">{lang === 'bn' ? c.name : c.en}</p>
            <p className="text-white/75 font-semibold text-sm mt-1">{lang === 'bn' ? bnNum(inClass.length) : inClass.length} {t('জন শিক্ষার্থী', 'students')} · {t('মাসিক ফি', 'Monthly fee')} {taka(store.feeStructure[c.id])}</p>
            <p className="mt-3 inline-block bg-white/12 border border-white/15 rounded-full px-3 py-1.5 text-sm font-bold">{t('আজ হাজিরা', 'Attendance today')} {att.pct}%</p>
          </div>
        )
      })}</div>}
    </div>
  )
}

export function Attendance({ ctx }) {
  const { store, lang, t, update, showToast, tick, role } = ctx
  const [cls, setCls] = useState(role === 'parent' ? store.students.find(s => s.id === PARENT_STUDENT_ID).classId : 'c8')
  const students = store.students.filter(s => s.classId === cls).sort((a, b) => a.roll - b.roll)
  const saved = store.attendance[today()] || {}
  const [draft, setDraft] = useState(null)
  const rec = draft || Object.fromEntries(students.map(s => [s.id, saved[s.id] || 'present']))
  const sum = attendanceSummary(rec, students.map(s => s.id))
  const setStatus = (id, v) => setDraft({ ...rec, [id]: v })
  const save = () => {
    update(d => { d.attendance[today()] = { ...(d.attendance[today()] || {}), ...rec } })
    setDraft(null); tick('attendance')
    showToast(t(`হাজিরা save হয়েছে — ${className(cls, lang)} ${bnNum(sum.pct)}% উপস্থিত`, `Attendance saved — ${className(cls, lang)} ${sum.pct}% present`))
  }
  const days = Object.keys(store.attendance).sort().reverse().slice(0, 5)
  const opts = [['present', t('উপস্থিত', 'Present'), 'bg-good text-white'], ['late', t('দেরি', 'Late'), 'bg-amber text-navy'], ['absent', t('অনুপস্থিত', 'Absent'), 'bg-bad text-white']]
  return (
    <div className="rise">
      <h2 className="font-display font-bold text-2xl text-navy">{t('দৈনিক হাজিরা', 'Daily attendance')}</h2>
      <p className="text-muted font-semibold mt-1">{t('আজ', 'Today')} · {today()} · {t('বড় button চেপে অবস্থা বদলাও, তারপর save করো।', 'Tap the big buttons, then save.')}</p>
      <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
        {CLASSES.map(c => <Chip key={c.id} active={cls === c.id} onClick={() => { setCls(c.id); setDraft(null) }}>{lang === 'bn' ? c.name : c.en}</Chip>)}
      </div>
      <div className="bg-navy text-white rounded-3xl p-5 mt-3 pattern flex flex-wrap items-center gap-4">
        <p className="font-display font-bold text-4xl text-amber2">{lang === 'bn' ? bnNum(sum.pct) : sum.pct}%</p>
        <div className="font-semibold text-white/85 text-sm leading-relaxed">
          <p>{t('উপস্থিত', 'Present')} {lang === 'bn' ? bnNum(sum.present) : sum.present} · {t('দেরি', 'Late')} {lang === 'bn' ? bnNum(sum.late) : sum.late} · {t('অনুপস্থিত', 'Absent')} {lang === 'bn' ? bnNum(sum.absent) : sum.absent}</p>
          <p className="text-white/65">{className(cls, lang)} · {lang === 'bn' ? bnNum(students.length) : students.length} {t('জন', 'students')}</p>
        </div>
        <span className="flex-1" />
        <Btn variant="amber" onClick={save}><Icon n="check" s={18} />{t('Save করো', 'Save')}</Btn>
      </div>
      <div className="space-y-2.5 mt-4">{students.map(s => (
        <div key={s.id} className="bg-card border border-line rounded-3xl p-3.5 shadow-sm">
          <div className="flex items-center gap-3 px-1">
            <Avatar name={s.nameBn} size={44} />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-navy truncate">{lang === 'bn' ? s.nameBn : s.name}</p>
              <p className="text-[13px] text-muted font-semibold">{t('রোল', 'Roll')} {lang === 'bn' ? bnNum(s.roll) : s.roll} · {t('সার্বিক হাজিরা', 'Overall')} {studentAttendancePct(store.attendance, s.id)}%</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-3">
            {opts.map(([v, label, activeCls]) => (
              <button key={v} onClick={() => setStatus(s.id, v)} className={`min-h-[50px] rounded-2xl font-bold ${rec[s.id] === v ? activeCls + ' shadow' : 'bg-cream text-muted'}`}>{label}</button>
            ))}
          </div>
        </div>
      ))}</div>
      <SectionTitle>{t('আগের দিনের হাজিরা', 'Recent days')}</SectionTitle>
      <div className="bg-card border border-line rounded-3xl divide-y divide-line shadow-sm">
        {days.map(d => {
          const s = attendanceSummary(store.attendance[d], store.students.map(x => x.id))
          return <div key={d} className="flex items-center gap-3 px-4 py-3.5"><span className="font-bold text-navy flex-1">{d}</span><span className="text-sm text-muted font-semibold">{t('উপস্থিত', 'Present')} {s.present + s.late}/{s.marked}</span><span className="font-display font-bold text-navy">{s.pct}%</span></div>
        })}
      </div>
    </div>
  )
}

export function Fees({ ctx }) {
  const { store, lang, t, role, setSheet, update, showToast } = ctx
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')
  const [structure, setStructure] = useState(null)
  const mine = role === 'parent' ? store.invoices.filter(i => i.studentId === PARENT_STUDENT_ID) : store.invoices
  const monthInvoices = mine.filter(i => i.month === monthNow())
  const totals = feeTotals(monthInvoices)
  const studentOf = id => store.students.find(s => s.id === id)
  const list = mine
    .filter(i => filter === 'all' || invoiceStatus(i) === filter)
    .filter(i => { const s = studentOf(i.studentId); return !q || (s && (s.nameBn + s.name).toLowerCase().includes(q.toLowerCase())) })
    .sort((a, b) => b.month.localeCompare(a.month) || invoiceDue(b) - invoiceDue(a))
  const statusBadge = inv => {
    const st = invoiceStatus(inv)
    return <span className={`text-xs font-bold px-2.5 py-1.5 rounded-full ${st === 'paid' ? 'bg-green-50 text-good' : st === 'partial' ? 'bg-amberbg text-amber' : 'bg-red-50 text-bad'}`}>{st === 'paid' ? t('পরিশোধ', 'Paid') : st === 'partial' ? t('আংশিক', 'Partial') : t('বকেয়া', 'Due')}</span>
  }
  return (
    <div className="rise">
      <h2 className="font-display font-bold text-2xl text-navy">{t('ফি ও বকেয়া', 'Fees & due')}</h2>
      <section className="bg-navy text-white rounded-[28px] p-6 mt-3 pattern ring-motif">
        <p className="text-amber2 text-[13px] font-bold">{t('এ মাসে আদায়', 'Collected this month')}</p>
        <p className="font-display font-bold text-4xl mt-1">{taka(totals.collected)}</p>
        <div className="h-3 rounded-full bg-white/15 mt-4 overflow-hidden"><div className="h-full bg-amber rounded-full" style={{ width: (totals.billed ? Math.round(totals.collected / totals.billed * 100) : 0) + '%' }} /></div>
        <p className="text-white/75 font-semibold text-sm mt-2.5">{t('মোট বিল', 'Billed')} {taka(totals.billed)} · {t('বকেয়া', 'Due')} <span className="text-amber2 font-bold">{taka(totals.due)}</span></p>
      </section>

      {role !== 'parent' && <div className="relative mt-4">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-faint"><Icon n="search" s={19} /></span>
        <input className={inp + ' !pl-11 !rounded-full shadow-sm'} placeholder={t('শিক্ষার্থীর নাম খোঁজো', 'Search student')} value={q} onChange={e => setQ(e.target.value)} />
      </div>}
      <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar pb-1">
        {[['all', t('সব invoice', 'All invoices')], ['due', t('বকেয়া', 'Due')], ['partial', t('আংশিক', 'Partial')], ['paid', t('পরিশোধ', 'Paid')]].map(([id, label]) => (
          <Chip key={id} active={filter === id} onClick={() => setFilter(id)}>{label}</Chip>
        ))}
      </div>
      {!list.length && <Empty text={t('এই filter-এ invoice নেই', 'No invoices in this filter')} />}
      <div className="space-y-2.5 mt-3">{list.map(inv => {
        const s = studentOf(inv.studentId); if (!s) return null
        const due = invoiceDue(inv)
        return (
          <div key={inv.id} className="bg-card border border-line rounded-3xl p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Avatar name={s.nameBn} size={46} />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-navy truncate">{lang === 'bn' ? s.nameBn : s.name}</p>
                <p className="text-[13px] text-muted font-semibold truncate">{className(s.classId, lang)} · {inv.title} · {inv.month}</p>
              </div>
              {statusBadge(inv)}
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3.5 text-center">
              {[[t('মোট', 'Total'), taka(inv.amount)], [t('জমা', 'Paid'), taka(inv.paid)], [t('বকেয়া', 'Due'), taka(due)]].map(([l, v], i) => (
                <div key={l} className="bg-ivory border border-line rounded-2xl py-2.5 px-1"><p className="text-[11px] font-bold text-faint">{l}</p><p className={`font-bold ${i === 2 && due > 0 ? 'text-bad' : 'text-navy'}`}>{v}</p></div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-3">
              {due > 0 && role === 'admin'
                ? <Btn variant="amber" cls="!min-h-[48px]" onClick={() => setSheet({ type: 'collectFee', invoiceId: inv.id })}>{t('ফি আদায় করো', 'Collect fee')}</Btn>
                : <span className="min-h-[48px] rounded-2xl bg-cream text-muted font-bold flex items-center justify-center text-sm">{due > 0 ? t('অফিসে জমা দাও', 'Pay at office') : t('সম্পূর্ণ পরিশোধ', 'Fully paid')}</span>}
              <Btn variant="ghost" cls="!min-h-[48px]" onClick={() => setSheet({ type: 'receipt', invoiceId: inv.id })}>{t('রসিদ দেখো', 'View receipt')}</Btn>
            </div>
          </div>
        )
      })}</div>

      {role === 'admin' && <>
        <SectionTitle>{t('ফি কাঠামো', 'Fee structure')}</SectionTitle>
        <div className="bg-card border border-line rounded-3xl p-5 shadow-sm">
          <div className="grid sm:grid-cols-2 gap-x-4">
            {CLASSES.map(c => (
              <Field key={c.id} label={(lang === 'bn' ? c.name : c.en) + ' · ' + t('মাসিক ফি (৳)', 'Monthly fee (৳)')}>
                <input className={inp} inputMode="numeric" value={(structure || store.feeStructure)[c.id]}
                  onChange={e => setStructure({ ...(structure || store.feeStructure), [c.id]: Number(e.target.value.replace(/\D/g, '')) || 0 })} />
              </Field>
            ))}
          </div>
          <Btn variant="primary" cls="w-full" onClick={() => {
            if (!structure) return showToast(t('আগে ফি বদলাও', 'Change a fee first'))
            update(d => { d.feeStructure = structure }); setStructure(null)
            showToast(t('ফি কাঠামো save হয়েছে, নতুন ভর্তিতে এই ফি যাবে', 'Fee structure saved for new admissions'))
          }}>{t('ফি কাঠামো save করো', 'Save fee structure')}</Btn>
        </div>
      </>}
    </div>
  )
}

export function Exams({ ctx }) {
  const { store, lang, t, role, update, showToast, setSheet, tick } = ctx
  const child = store.students.find(s => s.id === PARENT_STUDENT_ID)
  const [cls, setCls] = useState(role === 'parent' ? child.classId : 'c8')
  const [subject, setSubject] = useState('math')
  const [draft, setDraft] = useState(null)
  const students = store.students.filter(s => s.classId === cls).sort((a, b) => a.roll - b.roll)
  const merit = meritList(students, store.marks, SUBJECTS)
  const canEdit = role !== 'parent'

  const saveMarks = () => {
    if (!draft) return showToast(t('আগে নম্বর বদলাও', 'Change a mark first'))
    update(d => { Object.entries(draft).forEach(([sid, val]) => { d.marks[sid] = { ...(d.marks[sid] || {}), [subject]: Math.max(0, Math.min(100, Number(val) || 0)) } }) })
    setDraft(null); tick('attendance')
    showToast(t('নম্বর save হয়েছে, GPA ও মেধা তালিকা বদলে গেছে', 'Marks saved, GPA and merit list updated'))
  }

  if (role === 'parent') {
    const r = resultOf(store.marks[child.id] || {}, SUBJECTS)
    return (
      <div className="rise">
        <h2 className="font-display font-bold text-2xl text-navy">{t('পরীক্ষার ফলাফল', 'Exam result')}</h2>
        {!store.resultPublished
          ? <Empty text={t('ফলাফল এখনো প্রকাশিত হয়নি। প্রকাশ হলে এখানে দেখা যাবে।', 'Result not published yet. It will appear here.')} />
          : <ResultCard ctx={ctx} student={child} />}
      </div>
    )
  }

  return (
    <div className="rise">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="font-display font-bold text-2xl text-navy">{t('পরীক্ষা ও result', 'Exams & results')}</h2>
        {role === 'admin' && (
          <button onClick={() => { update(d => { d.resultPublished = !d.resultPublished }); showToast(store.resultPublished ? t('Result অপ্রকাশিত করা হয়েছে, অভিভাবক দেখতে পাবে না', 'Result unpublished, parents cannot see it') : t('Result প্রকাশিত, অভিভাবক এখন দেখতে পাবে', 'Result published for parents')) }}
            className={`min-h-[48px] px-4 rounded-full font-bold text-sm ${store.resultPublished ? 'bg-good text-white' : 'bg-cream text-navy'}`}>
            {store.resultPublished ? t('Result প্রকাশিত', 'Result published') : t('Result প্রকাশ করো', 'Publish result')}
          </button>
        )}
      </div>
      <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
        {CLASSES.map(c => <Chip key={c.id} active={cls === c.id} onClick={() => { setCls(c.id); setDraft(null) }}>{lang === 'bn' ? c.name : c.en}</Chip>)}
      </div>
      <div className="flex gap-2 mt-2.5 overflow-x-auto no-scrollbar pb-1">
        {SUBJECTS.map(s => <Chip key={s.id} active={subject === s.id} onClick={() => { setSubject(s.id); setDraft(null) }}>{lang === 'bn' ? s.name : s.en}</Chip>)}
      </div>

      <SectionTitle action={canEdit && <Btn variant="amber" cls="!min-h-[48px]" onClick={saveMarks}><Icon n="check" s={18} />{t('নম্বর save', 'Save marks')}</Btn>}>
        {subjectName(subject, lang)} · {t('নম্বর বসাও', 'Enter marks')} ({t('১০০-এর মধ্যে', 'out of 100')})
      </SectionTitle>
      <div className="space-y-2.5">{students.map(s => {
        const val = draft?.[s.id] ?? store.marks[s.id]?.[subject] ?? ''
        const g = val === '' ? null : gradeOf(Number(val))
        return (
          <div key={s.id} className="bg-card border border-line rounded-3xl p-3.5 shadow-sm flex items-center gap-3">
            <Avatar name={s.nameBn} size={44} />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-navy truncate">{lang === 'bn' ? s.nameBn : s.name}</p>
              <p className="text-[13px] text-muted font-semibold">{t('রোল', 'Roll')} {lang === 'bn' ? bnNum(s.roll) : s.roll}</p>
            </div>
            {g && <span className={`font-display font-bold px-3 py-1.5 rounded-full text-sm ${g.grade === 'F' ? 'bg-red-50 text-bad' : 'bg-amberbg text-amber'}`}>{g.grade}</span>}
            <input className="w-24 min-h-[52px] rounded-2xl border border-line bg-white text-center font-display font-bold text-lg text-navy outline-none focus:border-amber"
              inputMode="numeric" value={val} disabled={!canEdit}
              onChange={e => setDraft({ ...(draft || {}), [s.id]: e.target.value.replace(/\D/g, '').slice(0, 3) })} />
          </div>
        )
      })}</div>

      <SectionTitle>{t('মেধা তালিকা', 'Merit list')} · {className(cls, lang)}</SectionTitle>
      <div className="bg-card border border-line rounded-3xl divide-y divide-line shadow-sm overflow-hidden">
        {merit.map(m => (
          <button key={m.student.id} onClick={() => setSheet({ type: 'resultCard', studentId: m.student.id })} className="w-full flex items-center gap-3 px-4 py-3.5 text-left card-hover">
            <span className={`w-10 h-10 rounded-full font-display font-bold flex items-center justify-center shrink-0 ${m.merit === 1 ? 'bg-amber text-navy' : 'bg-cream text-navy'}`}>{lang === 'bn' ? bnNum(m.merit) : m.merit}</span>
            <span className="flex-1 min-w-0"><span className="font-bold text-navy block truncate">{lang === 'bn' ? m.student.nameBn : m.student.name}</span><span className="text-[13px] text-muted font-semibold">{t('রোল', 'Roll')} {m.student.roll} · {t('মোট', 'Total')} {m.total}</span></span>
            <span className="text-right shrink-0"><span className="block text-[11px] font-bold text-faint">GPA</span><span className={`font-display font-bold text-lg ${m.failed ? 'text-bad' : 'text-navy'}`}>{m.gpa.toFixed(2)}</span></span>
          </button>
        ))}
      </div>
      <p className="text-sm text-muted font-semibold mt-3">{t('নামে চাপ দিলে পুরো result card দেখা যাবে। কোনো বিষয়ে F থাকলে GPA ০, বোর্ডের নিয়ম অনুযায়ী।', 'Tap a name for the full result card. An F in any subject makes GPA 0, per board rules.')}</p>
    </div>
  )
}

export function Routine({ ctx }) {
  const { store, lang, t, role, setSheet } = ctx
  const child = store.students.find(s => s.id === PARENT_STUDENT_ID)
  const [cls, setCls] = useState(role === 'parent' ? child.classId : 'c8')
  const dayNames = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার']
  const todayName = dayNames[new Date().getDay()]
  const week = store.routine[cls] || []
  const [day, setDay] = useState(week.find(d => d.day === todayName)?.day || week[0]?.day)
  const activeDay = week.find(d => d.day === day) || week[0]
  return (
    <div className="rise">
      <h2 className="font-display font-bold text-2xl text-navy">{t('রুটিন ও নোটিশ', 'Routine & notices')}</h2>
      {role !== 'parent' && <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
        {CLASSES.map(c => <Chip key={c.id} active={cls === c.id} onClick={() => setCls(c.id)}>{lang === 'bn' ? c.name : c.en}</Chip>)}
      </div>}
      <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar pb-1">
        {week.map(d => <Chip key={d.day} active={activeDay?.day === d.day} onClick={() => setDay(d.day)}>{d.day}{d.day === todayName ? ' · ' + t('আজ', 'Today') : ''}</Chip>)}
      </div>
      <div className="bg-card border border-line rounded-3xl divide-y divide-line shadow-sm mt-3 overflow-hidden">
        {activeDay?.periods.map((p, i) => (
          <div key={i} className="flex items-center gap-3.5 px-4 py-3.5">
            <span className="w-11 h-11 rounded-2xl bg-amberbg text-amber font-display font-bold flex items-center justify-center shrink-0">{lang === 'bn' ? bnNum(i + 1) : i + 1}</span>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-navy truncate">{subjectName(p.subjectId, lang)}</p>
              <p className="text-[13px] text-muted font-semibold truncate">{store.teachers.find(x => x.id === p.teacherId)?.nameBn}</p>
            </div>
            <span className="font-bold text-navy bg-cream px-3 py-1.5 rounded-full text-sm shrink-0">{p.time}</span>
          </div>
        ))}
      </div>
      <SectionTitle action={role === 'admin' && <Btn variant="amber" cls="!min-h-[48px]" onClick={() => setSheet({ type: 'noticeForm' })}><Icon n="plus" s={18} />{t('নোটিশ দাও', 'Add notice')}</Btn>}>
        {t('নোটিশ বোর্ড', 'Notice board')}
      </SectionTitle>
      <NoticeList ctx={ctx} />
    </div>
  )
}

export function Lms({ ctx }) {
  const { store, lang, t, role, update, showToast, setSheet } = ctx
  const [courseId, setCourseId] = useState(null)
  const [lessonId, setLessonId] = useState(null)
  const [answers, setAnswers] = useState({})
  const [quizDone, setQuizDone] = useState(null)
  const studentId = PARENT_STUDENT_ID
  const progressOf = cid => store.progress[studentId]?.[cid] || { done: [], quizPct: null }
  const course = store.courses.find(c => c.id === courseId)
  const lesson = course?.lessons.find(l => l.id === lessonId)

  const markDone = () => {
    update(d => {
      d.progress[studentId] = d.progress[studentId] || {}
      const p = d.progress[studentId][course.id] || { done: [], quizPct: null }
      if (!p.done.includes(lesson.id)) p.done.push(lesson.id)
      d.progress[studentId][course.id] = p
    })
    showToast(t('পাঠ শেষ হিসেবে save হয়েছে', 'Lesson marked complete'))
  }
  const submitQuiz = () => {
    const score = quizScore(course.quiz, answers)
    setQuizDone(score)
    update(d => {
      d.progress[studentId] = d.progress[studentId] || {}
      const p = d.progress[studentId][course.id] || { done: [], quizPct: null }
      p.quizPct = score.pct
      d.progress[studentId][course.id] = p
    })
  }

  if (course && lesson) return (
    <div className="rise">
      <button onClick={() => setLessonId(null)} className="min-h-[46px] font-bold text-amber flex items-center gap-1">← {lang === 'bn' ? course.title : course.en}</button>
      <div className="bg-navy text-white rounded-[28px] p-6 pattern mt-2">
        <span className="w-14 h-14 rounded-full bg-amber text-navy flex items-center justify-center"><Icon n="play" s={26} /></span>
        <h2 className="font-display font-bold text-2xl leading-snug mt-4">{lesson.title}</h2>
        <p className="text-white/70 font-semibold text-sm mt-1 flex items-center gap-1.5"><Icon n="clock" s={15} />{lang === 'bn' ? bnNum(lesson.mins) : lesson.mins} {t('মিনিটের পাঠ', 'min lesson')} · {t('Video জায়গা নমুনা, লেখা পাঠ নিচে', 'Video slot is a placeholder, written lesson below')}</p>
      </div>
      <div className="bg-card border border-line rounded-3xl p-5 sm:p-6 shadow-sm mt-4">
        <p className="text-[17px] leading-[1.85]">{lesson.body}</p>
        <Btn variant={progressOf(course.id).done.includes(lesson.id) ? 'ghost' : 'amber'} cls="w-full mt-5" onClick={markDone}>
          <Icon n="check" s={18} />{progressOf(course.id).done.includes(lesson.id) ? t('পাঠ শেষ করা হয়েছে', 'Lesson completed') : t('পাঠ শেষ করলাম', 'Mark lesson complete')}
        </Btn>
      </div>
    </div>
  )

  if (course) {
    const p = progressOf(course.id)
    const pct = Math.round((p.done.length / Math.max(1, course.lessons.length)) * 100)
    return (
      <div className="rise">
        <button onClick={() => { setCourseId(null); setQuizDone(null); setAnswers({}) }} className="min-h-[46px] font-bold text-amber flex items-center gap-1">← {t('সব course', 'All courses')}</button>
        <section className="rounded-[28px] p-6 text-white pattern" style={{ background: course.color }}>
          <p className="text-amber2 text-[13px] font-bold">{className(course.classId, lang)} · {store.teachers.find(x => x.id === course.teacherId)?.nameBn}</p>
          <h2 className="font-display font-bold text-[26px] leading-snug mt-1">{lang === 'bn' ? course.title : course.en}</h2>
          <div className="h-3 rounded-full bg-white/20 mt-4 overflow-hidden"><div className="h-full bg-amber rounded-full" style={{ width: pct + '%' }} /></div>
          <p className="text-white/80 font-semibold text-sm mt-2">{t('অগ্রগতি', 'Progress')} {pct}% · {lang === 'bn' ? bnNum(p.done.length) : p.done.length}/{lang === 'bn' ? bnNum(course.lessons.length) : course.lessons.length} {t('পাঠ শেষ', 'lessons done')}{p.quizPct !== null && p.quizPct !== undefined ? ' · Quiz ' + p.quizPct + '%' : ''}</p>
        </section>
        <SectionTitle action={role === 'teacher' && <Btn variant="amber" cls="!min-h-[48px]" onClick={() => setSheet({ type: 'lessonForm', courseId: course.id })}><Icon n="plus" s={18} />{t('পাঠ যোগ', 'Add lesson')}</Btn>}>{t('পাঠসমূহ', 'Lessons')}</SectionTitle>
        <div className="space-y-2.5">{course.lessons.map((l, i) => (
          <button key={l.id} onClick={() => setLessonId(l.id)} className="card-hover w-full text-left bg-card border border-line rounded-3xl p-4 flex items-center gap-3.5 shadow-sm">
            <span className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${p.done.includes(l.id) ? 'bg-good text-white' : 'bg-amberbg text-amber'}`}>{p.done.includes(l.id) ? <Icon n="check" /> : <Icon n="play" s={19} />}</span>
            <span className="flex-1 min-w-0"><span className="font-bold text-navy block truncate">{lang === 'bn' ? bnNum(i + 1) : i + 1}. {l.title}</span><span className="text-[13px] text-muted font-semibold">{lang === 'bn' ? bnNum(l.mins) : l.mins} {t('মিনিট', 'min')}</span></span>
            <Icon n="chev" cls="text-faint" />
          </button>
        ))}</div>

        <SectionTitle action={role === 'teacher' && <Btn variant="ghost" cls="!min-h-[48px]" onClick={() => setSheet({ type: 'quizForm', courseId: course.id })}><Icon n="plus" s={18} />{t('প্রশ্ন যোগ', 'Add question')}</Btn>}>{t('Quiz যাচাই', 'Quiz check')}</SectionTitle>
        <div className="bg-card border border-line rounded-3xl p-5 shadow-sm space-y-5">
          {course.quiz.map((q, qi) => (
            <div key={qi}>
              <p className="font-bold text-navy leading-relaxed">{lang === 'bn' ? bnNum(qi + 1) : qi + 1}. {q.q}</p>
              <div className="grid sm:grid-cols-2 gap-2 mt-2.5">
                {q.options.map((opt, oi) => {
                  const picked = answers[qi] === oi
                  const reveal = quizDone && oi === q.answer
                  const wrong = quizDone && picked && oi !== q.answer
                  return (
                    <button key={oi} onClick={() => { setAnswers({ ...answers, [qi]: oi }); setQuizDone(null) }}
                      className={`min-h-[52px] rounded-2xl px-4 text-left font-bold border ${reveal ? 'bg-green-50 border-good text-good' : wrong ? 'bg-red-50 border-bad text-bad' : picked ? 'bg-navy text-white border-navy' : 'bg-ivory border-line text-ink'}`}>{opt}</button>
                  )
                })}
              </div>
            </div>
          ))}
          {quizDone
            ? <div className="bg-amberbg border border-sand rounded-2xl px-4 py-3.5 font-bold text-navy text-center">{t('তোমার score', 'Your score')}: {lang === 'bn' ? bnNum(quizDone.correct) : quizDone.correct}/{lang === 'bn' ? bnNum(quizDone.total) : quizDone.total} · {quizDone.pct}%</div>
            : <Btn variant="amber" cls="w-full" onClick={submitQuiz}>{t('উত্তর জমা দাও', 'Submit answers')}</Btn>}
        </div>
      </div>
    )
  }

  return (
    <div className="rise">
      <h2 className="font-display font-bold text-2xl text-navy">{t('LMS পাঠ ও quiz', 'LMS lessons & quiz')}</h2>
      <p className="text-muted font-semibold mt-1">{t('বাড়িতে বসে পাঠ পড়ো, quiz দিয়ে যাচাই করো। অগ্রগতি save থাকে।', 'Learn at home, check with quizzes. Progress is saved.')}</p>
      <div className="grid sm:grid-cols-2 gap-3.5 mt-5">{store.courses.map(c => {
        const p = progressOf(c.id)
        const pct = Math.round((p.done.length / Math.max(1, c.lessons.length)) * 100)
        return (
          <button key={c.id} onClick={() => setCourseId(c.id)} className="card-hover text-left rounded-[26px] p-5 text-white pattern shadow-sm" style={{ background: c.color }}>
            <span className="w-12 h-12 rounded-2xl bg-white/14 border border-white/20 flex items-center justify-center"><Icon n="book" s={24} /></span>
            <span className="font-display font-bold text-xl leading-snug block mt-3.5">{lang === 'bn' ? c.title : c.en}</span>
            <span className="text-white/75 font-semibold text-sm block mt-1">{className(c.classId, lang)} · {store.teachers.find(x => x.id === c.teacherId)?.nameBn} · {lang === 'bn' ? bnNum(c.lessons.length) : c.lessons.length} {t('পাঠ', 'lessons')}</span>
            <span className="block h-2.5 rounded-full bg-white/20 mt-4 overflow-hidden"><span className="block h-full bg-amber rounded-full" style={{ width: pct + '%' }} /></span>
            <span className="text-[13px] font-bold text-amber2 block mt-2">{t('অগ্রগতি', 'Progress')} {pct}%{p.quizPct !== null && p.quizPct !== undefined ? ' · Quiz ' + p.quizPct + '%' : ''}</span>
          </button>
        )
      })}</div>
    </div>
  )
}

export function Settings({ ctx }) {
  const { store, lang, t, update, showToast } = ctx
  const [form, setForm] = useState(store.institution)
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob); a.download = 'noor-academy-demo-data.json'; a.click()
    URL.revokeObjectURL(a.href)
  }
  return (
    <div className="rise">
      <h2 className="font-display font-bold text-2xl text-navy">{t('সেটিংস', 'Settings')}</h2>
      <div className="bg-card border border-line rounded-3xl p-5 sm:p-6 shadow-sm mt-4">
        <h3 className="font-display font-bold text-lg text-navy">{t('প্রতিষ্ঠানের তথ্য', 'Institution info')}</h3>
        <p className="text-sm text-muted font-semibold mt-1">{t('এই তথ্য রসিদ, result card আর landing-এ দেখা যাবে।', 'Shown on receipts, result cards and the landing page.')}</p>
        <div className="grid sm:grid-cols-2 gap-x-4 mt-4">
          <Field label={t('নাম (বাংলা)', 'Name (Bangla)')}><input className={inp} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label={t('নাম (English)', 'Name (English)')}><input className={inp} value={form.nameEn} onChange={e => setForm({ ...form, nameEn: e.target.value })} /></Field>
          <Field label={t('ঠিকানা', 'Address')}><input className={inp} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></Field>
          <Field label={t('ফোন', 'Phone')}><input className={inp} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></Field>
          <Field label={t('শিক্ষাবর্ষ', 'Academic year')}><input className={inp} value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} /></Field>
          <Field label={t('Tagline', 'Tagline')}><input className={inp} value={form.tagline} onChange={e => setForm({ ...form, tagline: e.target.value })} /></Field>
        </div>
        <Btn cls="w-full" onClick={() => { update(d => { d.institution = form }); showToast(t('তথ্য save হয়েছে', 'Info saved')) }}>{t('Save করো', 'Save')}</Btn>
      </div>
      <div className="bg-card border border-line rounded-3xl p-5 sm:p-6 shadow-sm mt-4">
        <h3 className="font-display font-bold text-lg text-navy">{t('Demo data', 'Demo data')}</h3>
        <p className="text-sm text-muted font-semibold mt-1 leading-relaxed">{t('সব তথ্য এই browser-এর localStorage-এ থাকে, আসল backend নেই। Production version-এ Supabase database ও login বসবে।', 'All data lives in this browser localStorage, no live backend. Production would use Supabase database and login.')}</p>
        <div className="grid sm:grid-cols-2 gap-2.5 mt-4">
          <Btn variant="ghost" onClick={exportJson}>{t('JSON export করো', 'Export JSON')}</Btn>
          <Btn variant="ghost" onClick={() => { localStorage.removeItem(STORE_KEY); localStorage.removeItem(TOUR_KEY); location.reload() }}>{t('Demo reset করো', 'Reset demo')}</Btn>
        </div>
        <p className="text-sm text-muted font-semibold mt-5">Designed &amp; Developed by <a className="underline text-navy font-bold" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></p>
      </div>
    </div>
  )
}
