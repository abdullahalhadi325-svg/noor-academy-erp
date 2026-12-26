import React, { useState } from 'react'
import { CLASSES, SUBJECTS } from './lib/data.js'
import { taka, bnNum, validBdPhone, invoiceDue, feeTotals, studentAttendancePct, nextRoll, resultOf } from './lib/calc.js'
import { Icon, Sheet, Field, inp, Btn, Avatar, ResultCard, today, monthNow, className, subjectName } from './ui.jsx'
import { NAV, BOTTOM } from './views.jsx'
export function SheetRenderer({ sheet, ctx, close }) {
  const { store, lang, t, update, showToast, role, setTab, tick } = ctx
  const [form, setForm] = useState({})
  const [err, setErr] = useState('')
  const studentOf = id => store.students.find(s => s.id === id)

  if (sheet.type === 'more') {
    const nav = NAV[role].filter(([id]) => !BOTTOM[role].includes(id))
    return (
      <Sheet title={t('আরো module', 'More modules')} onClose={close}>
        <div className="space-y-2">
          {nav.map(([id, icon, bn, en]) => (
            <button key={id} onClick={() => { setTab(id); close() }} className="w-full min-h-[58px] bg-ivory border border-line rounded-2xl px-4 flex items-center gap-3 font-bold text-navy">
              <span className="w-10 h-10 rounded-xl bg-amberbg text-amber flex items-center justify-center"><Icon n={icon} s={20} /></span>
              {lang === 'bn' ? bn : en}
              {id === 'admissions' && store.admissions.some(a => a.status === 'pending') && <span className="ml-auto bg-amber text-navy text-xs font-bold px-2 py-1 rounded-full">{store.admissions.filter(a => a.status === 'pending').length}</span>}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted font-semibold mt-5 text-center">Designed &amp; Developed by <a className="underline text-navy font-bold" href="https://abdullahalhadi.vercel.app" target="_blank" rel="noreferrer">Abdullah Al Hadi</a></p>
      </Sheet>
    )
  }

  if (sheet.type === 'collectFee') {
    const inv = store.invoices.find(i => i.id === sheet.invoiceId)
    const s = studentOf(inv.studentId)
    const due = invoiceDue(inv)
    const amount = form.amount ?? due
    return (
      <Sheet title={t('ফি আদায়', 'Collect fee')} onClose={close}>
        <div className="flex items-center gap-3 bg-ivory border border-line rounded-2xl p-4">
          <Avatar name={s.nameBn} />
          <div className="min-w-0">
            <p className="font-bold text-navy truncate">{lang === 'bn' ? s.nameBn : s.name}</p>
            <p className="text-sm text-muted font-semibold">{className(s.classId, lang)} · {inv.month} · {t('বকেয়া', 'Due')} <span className="text-bad font-bold">{taka(due)}</span></p>
          </div>
        </div>
        <div className="mt-4">
          <Field label={t('জমার পরিমাণ (৳)', 'Amount (৳)')}><input className={inp} inputMode="numeric" value={amount} onChange={e => setForm({ ...form, amount: Number(e.target.value.replace(/\D/g, '')) || 0 })} /></Field>
          <div className="grid grid-cols-3 gap-2 mb-3.5">
            {[[t('অর্ধেক', 'Half'), Math.round(due / 2)], [t('পুরোটা', 'Full'), due], ['৳500', Math.min(500, due)]].map(([l, v]) => (
              <button key={l} onClick={() => setForm({ ...form, amount: v })} className="min-h-[48px] rounded-2xl bg-cream text-navy font-bold">{l}</button>
            ))}
          </div>
          <Field label={t('পদ্ধতি', 'Method')}>
            <div className="grid grid-cols-3 gap-2">
              {['Cash', 'bKash', 'Nagad'].map(m => (
                <button key={m} onClick={() => setForm({ ...form, method: m })} className={`min-h-[50px] rounded-2xl font-bold ${(form.method || 'Cash') === m ? 'bg-navy text-white' : 'bg-cream text-muted'}`}>{m}</button>
              ))}
            </div>
          </Field>
          {err && <p className="bg-red-50 text-bad font-bold rounded-2xl px-4 py-3 mb-3">{err}</p>}
          <Btn variant="amber" cls="w-full" onClick={() => {
            if (!amount || amount <= 0) return setErr(t('পরিমাণ দাও', 'Enter an amount'))
            update(d => {
              const target = d.invoices.find(i => i.id === inv.id)
              const paid = Math.min(amount, invoiceDue(target))
              target.paid += paid
              target.payments = [...(target.payments || []), { amount: paid, date: today(), method: form.method || 'Cash' }]
            })
            tick('fee'); close()
            showToast(t(`ফি আদায় হয়েছে ${taka(Math.min(amount, due))}, বকেয়া এখন ${taka(Math.max(0, due - amount))}`, `Collected ${taka(Math.min(amount, due))}, due now ${taka(Math.max(0, due - amount))}`))
          }}>{t('আদায় নিশ্চিত করো', 'Confirm collection')} · {taka(Math.min(amount || 0, due))}</Btn>
        </div>
      </Sheet>
    )
  }

  if (sheet.type === 'receipt') {
    const inv = store.invoices.find(i => i.id === sheet.invoiceId)
    const s = studentOf(inv.studentId)
    return (
      <Sheet title={t('ফি রসিদ', 'Fee receipt')} onClose={close}>
        <div className="print-area bg-white border border-line rounded-3xl overflow-hidden">
          <div className="bg-navy text-white p-5 pattern text-center">
            <p className="font-display font-bold text-xl">{lang === 'bn' ? store.institution.name : store.institution.nameEn}</p>
            <p className="text-white/70 text-sm font-semibold">{store.institution.address} · {store.institution.phone}</p>
            <p className="inline-block bg-amber text-navy font-bold text-sm px-4 py-1.5 rounded-full mt-3">{t('মানি রসিদ', 'Money receipt')}</p>
          </div>
          <div className="p-5 space-y-2.5 font-semibold">
            {[[t('শিক্ষার্থী', 'Student'), lang === 'bn' ? s.nameBn : s.name], [t('শ্রেণি ও রোল', 'Class & roll'), className(s.classId, lang) + ' · ' + s.roll], [t('খাত', 'Head'), inv.title + ' · ' + inv.month], [t('মোট বিল', 'Total billed'), taka(inv.amount)], [t('জমা হয়েছে', 'Paid'), taka(inv.paid)], [t('বকেয়া', 'Due'), taka(invoiceDue(inv))]].map(([l, v]) => (
              <div key={l} className="flex justify-between gap-4 border-b border-dashed border-line pb-2"><span className="text-muted">{l}</span><span className="font-bold text-navy text-right">{v}</span></div>
            ))}
            {(inv.payments || []).map((p, i) => (
              <p key={i} className="text-sm text-muted">{t('জমা', 'Payment')} {p.date} · {p.method} · <span className="font-bold text-navy">{taka(p.amount)}</span></p>
            ))}
            <button onClick={() => window.print()} className="w-full min-h-[50px] rounded-2xl bg-navy text-white font-bold mt-2">{t('রসিদ print করো', 'Print receipt')}</button>
            <p className="text-center text-[13px] text-faint font-semibold pt-2">Software by <span className="text-navy font-bold">Abdullah Al Hadi</span> · Noor Academy ERP demo · Sample data</p>
          </div>
        </div>
      </Sheet>
    )
  }

  if (sheet.type === 'resultCard') {
    const s = studentOf(sheet.studentId)
    return <Sheet title={t('Result card', 'Result card')} onClose={close} wide><ResultCard ctx={ctx} student={s} /></Sheet>
  }

  if (sheet.type === 'studentProfile') {
    const s = studentOf(sheet.studentId)
    const due = feeTotals(store.invoices.filter(i => i.studentId === s.id)).due
    const r = resultOf(store.marks[s.id] || {}, SUBJECTS)
    return (
      <Sheet title={lang === 'bn' ? s.nameBn : s.name} onClose={close} wide>
        <div className="flex items-center gap-3.5">
          <Avatar name={s.nameBn} size={58} />
          <div className="min-w-0">
            <p className="font-display font-bold text-navy text-xl leading-snug truncate">{lang === 'bn' ? s.nameBn : s.name}</p>
            <p className="text-sm text-muted font-semibold">{className(s.classId, lang)} · {t('রোল', 'Roll')} {s.roll} · {t('ভর্তি', 'Joined')} {s.joined}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 mt-4 text-center">
          {[[t('বকেয়া ফি', 'Fee due'), taka(due)], [t('হাজিরা', 'Attendance'), studentAttendancePct(store.attendance, s.id) + '%'], ['GPA', r.gpa.toFixed(2)]].map(([l, v]) => (
            <div key={l} className="bg-amberbg border border-sand rounded-2xl py-3 px-1"><p className="text-[11px] font-bold text-muted">{l}</p><p className="font-display font-bold text-lg text-navy">{v}</p></div>
          ))}
        </div>
        <div className="mt-4 space-y-2 font-semibold">
          <p className="flex justify-between border-b border-dashed border-line pb-2"><span className="text-muted">{t('অভিভাবক', 'Guardian')}</span><span className="font-bold text-navy">{s.guardian}</span></p>
          <p className="flex justify-between border-b border-dashed border-line pb-2"><span className="text-muted">{t('মোবাইল', 'Mobile')}</span><span className="font-bold text-navy">{s.phone}</span></p>
          <p className="flex justify-between border-b border-dashed border-line pb-2"><span className="text-muted">{t('ঠিকানা', 'Address')}</span><span className="font-bold text-navy">{s.address}</span></p>
        </div>
        {role === 'admin' && <Btn variant="ghost" cls="w-full mt-4" onClick={() => ctx.setSheet({ type: 'studentForm', student: s })}>{t('তথ্য edit করো', 'Edit info')}</Btn>}
      </Sheet>
    )
  }

  if (sheet.type === 'studentForm' || sheet.type === 'teacherForm') {
    const isTeacher = sheet.type === 'teacherForm'
    const existing = sheet.student || sheet.teacher
    const f = { nameBn: '', name: '', classId: 'c6', subjectId: 'bangla', title: 'শিক্ষক', guardian: '', phone: '', address: '', ...existing, ...form }
    const save = () => {
      if (!f.nameBn.trim()) return setErr(t('নাম দাও', 'Name required'))
      if (f.phone && !validBdPhone(f.phone)) return setErr(t('সঠিক মোবাইল নম্বর দাও', 'Enter a valid mobile number'))
      update(d => {
        if (isTeacher) {
          if (existing) Object.assign(d.teachers.find(x => x.id === existing.id), f)
          else d.teachers.push({ id: 't' + Date.now(), ...f })
        } else if (existing) Object.assign(d.students.find(x => x.id === existing.id), f)
        else {
          const id = 's' + Date.now()
          const roll = nextRoll(d.students, f.classId)
          d.students.push({ id, ...f, name: f.name || f.nameBn, roll, joined: today() })
          d.invoices.push({ id: 'inv' + Date.now(), studentId: id, month: monthNow(), title: 'মাসিক বেতন', amount: d.feeStructure[f.classId], paid: 0, payments: [] })
        }
      })
      close(); showToast(existing ? t('তথ্য update হয়েছে', 'Updated') : t('যোগ করা হয়েছে', 'Added'))
    }
    return (
      <Sheet title={existing ? t('তথ্য edit', 'Edit info') : isTeacher ? t('নতুন শিক্ষক', 'New teacher') : t('নতুন শিক্ষার্থী', 'New student')} onClose={close}>
        <Field label={t('নাম (বাংলা)', 'Name (Bangla)')}><input className={inp} value={f.nameBn} onChange={e => setForm({ ...form, nameBn: e.target.value })} /></Field>
        <Field label={t('নাম (English)', 'Name (English)')}><input className={inp} value={f.name} onChange={e => setForm({ ...form, name: e.target.value })} /></Field>
        {isTeacher
          ? <>
              <Field label={t('বিষয়', 'Subject')}><select className={inp} value={f.subjectId} onChange={e => setForm({ ...form, subjectId: e.target.value })}>{SUBJECTS.map(s => <option key={s.id} value={s.id}>{lang === 'bn' ? s.name : s.en}</option>)}</select></Field>
              <Field label={t('পদবি', 'Title')}><input className={inp} value={f.title} onChange={e => setForm({ ...form, title: e.target.value })} /></Field>
            </>
          : <>
              <Field label={t('শ্রেণি', 'Class')}><select className={inp} value={f.classId} onChange={e => setForm({ ...form, classId: e.target.value })}>{CLASSES.map(c => <option key={c.id} value={c.id}>{lang === 'bn' ? c.name : c.en}</option>)}</select></Field>
              <Field label={t('অভিভাবক', 'Guardian')}><input className={inp} value={f.guardian} onChange={e => setForm({ ...form, guardian: e.target.value })} /></Field>
              <Field label={t('ঠিকানা', 'Address')}><input className={inp} value={f.address} onChange={e => setForm({ ...form, address: e.target.value })} /></Field>
            </>}
        <Field label={t('মোবাইল', 'Mobile')}><input className={inp} type="tel" inputMode="tel" value={f.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="01712345678" /></Field>
        {err && <p className="bg-red-50 text-bad font-bold rounded-2xl px-4 py-3 mb-3">{err}</p>}
        <Btn variant="amber" cls="w-full" onClick={save}>{t('Save করো', 'Save')}</Btn>
      </Sheet>
    )
  }

  if (sheet.type === 'noticeForm') {
    return (
      <Sheet title={t('নতুন নোটিশ', 'New notice')} onClose={close}>
        <Field label={t('শিরোনাম', 'Title')}><input className={inp} value={form.title || ''} onChange={e => setForm({ ...form, title: e.target.value })} /></Field>
        <Field label={t('বিস্তারিত', 'Details')}><textarea className={inp + ' min-h-[110px]'} value={form.body || ''} onChange={e => setForm({ ...form, body: e.target.value })} /></Field>
        <label className="flex items-center gap-3 min-h-[50px] font-bold text-navy">
          <input type="checkbox" className="w-6 h-6 accent-[#D98E1B]" checked={!!form.pinned} onChange={e => setForm({ ...form, pinned: e.target.checked })} />
          {t('গুরুত্বপূর্ণ হিসেবে উপরে রাখো', 'Pin as important')}
        </label>
        {err && <p className="bg-red-50 text-bad font-bold rounded-2xl px-4 py-3 mb-3">{err}</p>}
        <Btn variant="amber" cls="w-full" onClick={() => {
          if (!form.title?.trim() || !form.body?.trim()) return setErr(t('শিরোনাম ও বিস্তারিত দাও', 'Title and details required'))
          update(d => { d.notices.unshift({ id: 'n' + Date.now(), title: form.title, body: form.body, pinned: !!form.pinned, date: today() }) })
          close(); showToast(t('নোটিশ প্রকাশ হয়েছে', 'Notice published'))
        }}>{t('নোটিশ প্রকাশ করো', 'Publish notice')}</Btn>
      </Sheet>
    )
  }

  if (sheet.type === 'lessonForm' || sheet.type === 'quizForm') {
    const isQuiz = sheet.type === 'quizForm'
    return (
      <Sheet title={isQuiz ? t('Quiz প্রশ্ন যোগ', 'Add quiz question') : t('নতুন পাঠ যোগ', 'Add lesson')} onClose={close}>
        {isQuiz
          ? <>
              <Field label={t('প্রশ্ন', 'Question')}><input className={inp} value={form.q || ''} onChange={e => setForm({ ...form, q: e.target.value })} /></Field>
              {[0, 1, 2, 3].map(i => (
                <Field key={i} label={t('Option', 'Option') + ' ' + (i + 1) + (i === 0 ? t(' (সঠিক উত্তর)', ' (correct answer)') : '')}>
                  <input className={inp} value={(form.options || [])[i] || ''} onChange={e => { const o = [...(form.options || ['', '', '', ''])]; o[i] = e.target.value; setForm({ ...form, options: o }) }} />
                </Field>
              ))}
            </>
          : <>
              <Field label={t('পাঠের শিরোনাম', 'Lesson title')}><input className={inp} value={form.title || ''} onChange={e => setForm({ ...form, title: e.target.value })} /></Field>
              <Field label={t('সময় (মিনিট)', 'Duration (minutes)')}><input className={inp} inputMode="numeric" value={form.mins || ''} onChange={e => setForm({ ...form, mins: Number(e.target.value.replace(/\D/g, '')) || 0 })} /></Field>
              <Field label={t('পাঠের লেখা', 'Lesson text')}><textarea className={inp + ' min-h-[130px]'} value={form.body || ''} onChange={e => setForm({ ...form, body: e.target.value })} /></Field>
            </>}
        {err && <p className="bg-red-50 text-bad font-bold rounded-2xl px-4 py-3 mb-3">{err}</p>}
        <Btn variant="amber" cls="w-full" onClick={() => {
          if (isQuiz) {
            const o = form.options || []
            if (!form.q?.trim() || o.some(x => !x?.trim())) return setErr(t('প্রশ্ন ও ৪টা option দাও', 'Question and 4 options required'))
            update(d => { d.courses.find(c => c.id === sheet.courseId).quiz.push({ q: form.q, options: o, answer: 0 }) })
          } else {
            if (!form.title?.trim() || !form.body?.trim()) return setErr(t('শিরোনাম ও লেখা দাও', 'Title and text required'))
            update(d => { d.courses.find(c => c.id === sheet.courseId).lessons.push({ id: 'l' + Date.now(), title: form.title, mins: form.mins || 10, body: form.body }) })
          }
          close(); showToast(t('যোগ করা হয়েছে', 'Added'))
        }}>{t('যোগ করো', 'Add')}</Btn>
      </Sheet>
    )
  }

  return null
}
