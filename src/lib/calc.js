// Noor Academy core calculations — pure functions, unit tested in tests/calc.test.mjs
export const taka = n => '৳' + Math.round(n || 0).toLocaleString('en-IN')
export const bnNum = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d])
export const validBdPhone = p => /^01[3-9]\d{8}$/.test(String(p || '').replace(/[\s-]/g, ''))

// BD grade scale (marks out of 100)
export function gradeOf(marks) {
  const m = Number(marks)
  if (m >= 80) return { grade: 'A+', point: 5.0 }
  if (m >= 70) return { grade: 'A', point: 4.0 }
  if (m >= 60) return { grade: 'A-', point: 3.5 }
  if (m >= 50) return { grade: 'B', point: 3.0 }
  if (m >= 40) return { grade: 'C', point: 2.0 }
  if (m >= 33) return { grade: 'D', point: 1.0 }
  return { grade: 'F', point: 0 }
}

// marks: {subjectId: number}; returns rows, total, average, GPA (fail in any subject => GPA 0, BD board rule)
export function resultOf(marks, subjects) {
  const rows = subjects.map(s => {
    const m = marks?.[s.id]
    const has = m !== undefined && m !== null && m !== ''
    const g = has ? gradeOf(m) : { grade: '—', point: 0 }
    return { subject: s, marks: has ? Number(m) : null, grade: g.grade, point: g.point }
  })
  const entered = rows.filter(r => r.marks !== null)
  const total = entered.reduce((a, r) => a + r.marks, 0)
  const failed = entered.some(r => r.grade === 'F')
  const gpa = !entered.length ? 0 : failed ? 0 : entered.reduce((a, r) => a + r.point, 0) / entered.length
  return { rows, total, average: entered.length ? total / entered.length : 0, gpa: Math.round(gpa * 100) / 100, failed, entered: entered.length }
}

export function meritList(students, marksByStudent, subjects) {
  return students
    .map(st => ({ student: st, ...resultOf(marksByStudent[st.id] || {}, subjects) }))
    .filter(r => r.entered > 0)
    .sort((a, b) => b.gpa - a.gpa || b.total - a.total || a.student.roll - b.student.roll)
    .map((r, i) => ({ ...r, merit: i + 1 }))
}

// fees
export const invoiceDue = inv => Math.max(0, (inv.amount || 0) - (inv.paid || 0))
export const invoiceStatus = inv => invoiceDue(inv) === 0 ? 'paid' : (inv.paid > 0 ? 'partial' : 'due')
export function collectFee(inv, amount) {
  const pay = Math.max(0, Math.min(Number(amount) || 0, invoiceDue(inv)))
  return { ...inv, paid: (inv.paid || 0) + pay, payments: [...(inv.payments || []), { amount: pay, date: new Date().toISOString().slice(0, 10), method: 'Cash' }] }
}
export const feeTotals = invoices => ({
  billed: invoices.reduce((a, i) => a + i.amount, 0),
  collected: invoices.reduce((a, i) => a + (i.paid || 0), 0),
  due: invoices.reduce((a, i) => a + invoiceDue(i), 0),
})

// attendance: records {studentId: 'present'|'absent'|'late'}
export function attendanceSummary(records, studentIds) {
  const vals = studentIds.map(id => records?.[id]).filter(Boolean)
  const present = vals.filter(v => v === 'present').length
  const late = vals.filter(v => v === 'late').length
  const absent = vals.filter(v => v === 'absent').length
  const marked = vals.length
  const pct = marked ? Math.round(((present + late) / marked) * 100) : 0
  return { present, late, absent, marked, total: studentIds.length, pct }
}
export function studentAttendancePct(history, studentId) {
  const days = Object.values(history || {})
  const vals = days.map(d => d[studentId]).filter(Boolean)
  if (!vals.length) return 0
  return Math.round((vals.filter(v => v !== 'absent').length / vals.length) * 100)
}

// admission approve -> student + first fee invoice (pure; ids injected for testability)
export function approveAdmission(app, { studentId, invoiceId, roll, monthlyFee, month }) {
  const student = { id: studentId, name: app.name, nameBn: app.nameBn || app.name, classId: app.classId, roll, guardian: app.guardian, phone: app.phone, address: app.address || '', joined: new Date().toISOString().slice(0, 10) }
  const invoice = { id: invoiceId, studentId, month, title: 'মাসিক বেতন', amount: monthlyFee, paid: 0, payments: [] }
  return { student, invoice }
}
export const nextRoll = (students, classId) => Math.max(0, ...students.filter(s => s.classId === classId).map(s => s.roll)) + 1

export const quizScore = (questions, answers) => {
  const correct = questions.filter((q, i) => answers[i] === q.answer).length
  return { correct, total: questions.length, pct: questions.length ? Math.round((correct / questions.length) * 100) : 0 }
}
