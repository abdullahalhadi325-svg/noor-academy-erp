import assert from 'node:assert'
import { gradeOf, resultOf, meritList, invoiceDue, collectFee, feeTotals, attendanceSummary, studentAttendancePct, approveAdmission, nextRoll, quizScore, validBdPhone } from '../src/lib/calc.js'
import { seedState, SUBJECTS, PARENT_STUDENT_ID } from '../src/lib/data.js'

let n = 0
const t = (name, fn) => { fn(); n++; console.log('ok -', name) }

t('grade boundaries BD scale', () => {
  assert.equal(gradeOf(80).grade, 'A+'); assert.equal(gradeOf(79).grade, 'A')
  assert.equal(gradeOf(70).point, 4); assert.equal(gradeOf(60).grade, 'A-')
  assert.equal(gradeOf(50).grade, 'B'); assert.equal(gradeOf(40).grade, 'C')
  assert.equal(gradeOf(33).grade, 'D'); assert.equal(gradeOf(32).grade, 'F')
})
t('result GPA + fail rule', () => {
  const r = resultOf({ bangla: 86, english: 82, math: 91, arabic: 94, science: 84, ict: 88 }, SUBJECTS)
  assert.equal(r.total, 525); assert.equal(r.gpa, 5)
  const f = resultOf({ bangla: 90, english: 90, math: 20, arabic: 90, science: 90, ict: 90 }, SUBJECTS)
  assert.equal(f.failed, true); assert.equal(f.gpa, 0)
})
t('merit ranking by GPA then total', () => {
  const st = [{ id: 'a', roll: 2 }, { id: 'b', roll: 1 }, { id: 'c', roll: 3 }]
  const marks = { a: { bangla: 85 }, b: { bangla: 95 }, c: { bangla: 75 } }
  const m = meritList(st, marks, SUBJECTS)
  assert.deepEqual(m.map(x => x.student.id), ['b', 'a', 'c'])
  assert.deepEqual(m.map(x => x.merit), [1, 2, 3])
})
t('fee due + partial collect capped', () => {
  const inv = { amount: 1500, paid: 500, payments: [] }
  assert.equal(invoiceDue(inv), 1000)
  const after = collectFee(inv, 400)
  assert.equal(after.paid, 900); assert.equal(invoiceDue(after), 600)
  const over = collectFee(after, 99999)
  assert.equal(over.paid, 1500); assert.equal(invoiceDue(over), 0)
})
t('fee totals', () => {
  const tot = feeTotals([{ amount: 1000, paid: 1000 }, { amount: 1500, paid: 500 }, { amount: 1200, paid: 0 }])
  assert.deepEqual(tot, { billed: 3700, collected: 1500, due: 2200 })
})
t('attendance summary pct counts late as present', () => {
  const s = attendanceSummary({ a: 'present', b: 'late', c: 'absent', d: 'present' }, ['a', 'b', 'c', 'd'])
  assert.equal(s.pct, 75); assert.equal(s.absent, 1)
  assert.equal(studentAttendancePct({ d1: { a: 'present' }, d2: { a: 'absent' }, d3: { a: 'late' }, d4: { a: 'present' } }, 'a'), 75)
})
t('admission approve creates student + invoice', () => {
  const { student, invoice } = approveAdmission(
    { name: 'Yusuf Ali', nameBn: 'ইউসুফ আলী', classId: 'c6', guardian: 'G', phone: '01712345678' },
    { studentId: 's99', invoiceId: 'inv99', roll: 6, monthlyFee: 1200, month: '2026-12' })
  assert.equal(student.roll, 6); assert.equal(student.classId, 'c6')
  assert.equal(invoice.amount, 1200); assert.equal(invoiceDue(invoice), 1200)
  assert.equal(nextRoll([{ classId: 'c6', roll: 5 }, { classId: 'c7', roll: 9 }], 'c6'), 6)
})
t('quiz score + BD phone', () => {
  assert.deepEqual(quizScore([{ answer: 1 }, { answer: 0 }, { answer: 2 }, { answer: 1 }], [1, 0, 0, 1]), { correct: 3, total: 4, pct: 75 })
  assert.ok(validBdPhone('01712345678')); assert.ok(!validBdPhone('01212345678')); assert.ok(!validBdPhone('0171234'))
})
t('seed internal consistency', () => {
  const s = seedState()
  assert.equal(s.students.length, 24); assert.equal(s.teachers.length, 8)
  assert.ok(s.students.find(x => x.id === PARENT_STUDENT_ID))
  s.invoices.forEach(inv => assert.ok(s.students.find(x => x.id === inv.studentId), 'invoice student exists'))
  const parent = resultOf(s.marks[PARENT_STUDENT_ID], SUBJECTS)
  assert.equal(parent.gpa, 5); assert.equal(parent.total, 525)
})
console.log(`\nAll ${n} calc test groups passed`)
