// Noor Academy seed data — all fictional sample data for the concept demo.
export const CLASSES = [
  { id: 'c6', name: 'ষষ্ঠ শ্রেণি', en: 'Class 6', fee: 1200 },
  { id: 'c7', name: 'সপ্তম শ্রেণি', en: 'Class 7', fee: 1300 },
  { id: 'c8', name: 'অষ্টম শ্রেণি', en: 'Class 8', fee: 1500 },
  { id: 'c9', name: 'নবম শ্রেণি', en: 'Class 9', fee: 1700 },
  { id: 'c10', name: 'দশম শ্রেণি', en: 'Class 10', fee: 1900 },
]
export const SUBJECTS = [
  { id: 'bangla', name: 'বাংলা', en: 'Bangla' },
  { id: 'english', name: 'ইংরেজি', en: 'English' },
  { id: 'math', name: 'গণিত', en: 'Math' },
  { id: 'arabic', name: 'আরবি / কুরআন', en: 'Arabic / Quran' },
  { id: 'science', name: 'বিজ্ঞান', en: 'Science' },
  { id: 'ict', name: 'তথ্য প্রযুক্তি', en: 'ICT' },
]
export const PARENT_STUDENT_ID = 's13'

const NAMES = [
  ['আরিফুল ইসলাম', 'Ariful Islam'], ['তানজিদ হাসান', 'Tanjid Hasan'], ['মেহেদী হাসান', 'Mehedi Hasan'], ['সাকিব আল হাসান', 'Sakib Al Hasan'], ['রাকিবুল ইসলাম', 'Rakibul Islam'],
  ['ফারহান আহমেদ', 'Farhan Ahmed'], ['নাঈম হোসেন', 'Naim Hossain'], ['শাহরিয়ার কবির', 'Shahriar Kabir'], ['ইমরান হোসেন', 'Imran Hossain'], ['আসিফ মাহমুদ', 'Asif Mahmud'],
  ['হাসান মাহমুদ', 'Hasan Mahmud'], ['তৌহিদুল ইসলাম', 'Touhidul Islam'], ['আরাফাত রহমান', 'Arafat Rahman'], ['সিয়াম আহমেদ', 'Siam Ahmed'], ['রিয়াদ হোসেন', 'Riyad Hossain'],
  ['মাহমুদুল হাসান', 'Mahmudul Hasan'], ['আব্দুল্লাহ আল মামুন', 'Abdullah Al Mamun'], ['জাহিদ হাসান', 'Zahid Hasan'], ['কামরুল হাসান', 'Kamrul Hasan'], ['শরিফুল ইসলাম', 'Shariful Islam'],
  ['নাহিদ হাসান', 'Nahid Hasan'], ['ফয়সাল আহমেদ', 'Faisal Ahmed'], ['রুবেল মিয়া', 'Rubel Mia'], ['আল আমিন', 'Al Amin'],
]
const GUARDIANS = ['মো. আব্দুর রহমান', 'মো. সেলিম উদ্দিন', 'হাজী নুরুল ইসলাম', 'মো. কামাল হোসেন', 'মো. জসিম উদ্দিন', 'মো. রফিকুল ইসলাম']

function seedStudents() {
  const perClass = [5, 5, 5, 5, 4]
  const out = []
  let idx = 0
  CLASSES.forEach((c, ci) => {
    for (let r = 1; r <= perClass[ci]; r++) {
      const [bn, en] = NAMES[idx]
      out.push({
        id: 's' + (idx + 1), name: en, nameBn: bn, classId: c.id, roll: r,
        guardian: GUARDIANS[idx % GUARDIANS.length],
        phone: '017' + String(10000000 + idx * 137913).slice(0, 8),
        address: 'নমুনা গ্রাম, মৌলভীবাজার', joined: '2026-01-05',
      })
      idx++
    }
  })
  return out
}

const TEACHERS = [
  ['মাওলানা আব্দুল করিম', 'Mawlana Abdul Karim', 'arabic', 'প্রধান শিক্ষক'],
  ['মো. শামসুল আলম', 'Md. Shamsul Alam', 'math', 'সিনিয়র শিক্ষক'],
  ['ফাতেমা বেগম', 'Fatema Begum', 'bangla', 'শিক্ষক'],
  ['মো. রেজাউল করিম', 'Md. Rezaul Karim', 'english', 'শিক্ষক'],
  ['আয়েশা সিদ্দিকা', 'Ayesha Siddika', 'science', 'শিক্ষক'],
  ['মো. তানভীর আহমেদ', 'Md. Tanvir Ahmed', 'ict', 'শিক্ষক'],
  ['হাফেজ মো. ইউসুফ', 'Hafez Md. Yusuf', 'arabic', 'হিফজ বিভাগ'],
  ['নুসরাত জাহান', 'Nusrat Jahan', 'bangla', 'সহকারী শিক্ষক'],
].map((t, i) => ({ id: 't' + (i + 1), nameBn: t[0], name: t[1], subjectId: t[2], title: t[3], phone: '018' + String(20000000 + i * 291731).slice(0, 8) }))

function seedRoutine() {
  const days = ['শনিবার', 'রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার']
  const times = ['৯:০০', '৯:৪৫', '১০:৩০', '১১:৩০', '১২:১৫', '১:০০']
  const routine = {}
  CLASSES.forEach((c, ci) => {
    routine[c.id] = days.map((day, di) => ({
      day,
      periods: times.map((time, pi) => {
        const s = SUBJECTS[(ci + di + pi) % SUBJECTS.length]
        const teacher = TEACHERS.find(t => t.subjectId === s.id) || TEACHERS[0]
        return { time, subjectId: s.id, teacherId: teacher.id }
      }),
    }))
  })
  return routine
}

function dateOffset(daysAgo) {
  const d = new Date(); d.setDate(d.getDate() - daysAgo)
  return d.toISOString().slice(0, 10)
}

export function seedState() {
  const students = seedStudents()
  const month = new Date().toISOString().slice(0, 7)
  const prev = new Date(); prev.setMonth(prev.getMonth() - 1)
  const prevMonth = prev.toISOString().slice(0, 7)

  const invoices = []
  students.forEach((st, i) => {
    const fee = CLASSES.find(c => c.id === st.classId).fee
    const pattern = i % 5
    const paid = pattern === 0 ? fee : pattern === 1 ? fee : pattern === 2 ? Math.round(fee / 2) : pattern === 3 ? 0 : fee
    invoices.push({ id: 'inv-' + st.id, studentId: st.id, month, title: 'মাসিক বেতন', amount: fee, paid, payments: paid ? [{ amount: paid, date: dateOffset(6), method: 'Cash' }] : [] })
    invoices.push({ id: 'invp-' + st.id, studentId: st.id, month: prevMonth, title: 'মাসিক বেতন', amount: fee, paid: i % 7 === 3 ? Math.round(fee / 2) : fee, payments: [{ amount: i % 7 === 3 ? Math.round(fee / 2) : fee, date: dateOffset(36), method: 'bKash' }] })
  })

  const attendance = {}
  ;[0, 1, 2, 3, 4].forEach(daysAgo => {
    const rec = {}
    students.forEach((st, i) => {
      const v = (i * 7 + daysAgo * 3) % 11
      rec[st.id] = v === 0 ? 'absent' : v === 1 ? 'late' : 'present'
    })
    attendance[dateOffset(daysAgo)] = rec
  })

  const marks = {}
  students.forEach((st, i) => {
    marks[st.id] = {}
    SUBJECTS.forEach((s, si) => {
      marks[st.id][s.id] = st.id === PARENT_STUDENT_ID
        ? [86, 82, 91, 94, 84, 88][si]
        : 42 + ((i * 13 + si * 17) % 55)
    })
  })

  return {
    institution: { name: 'নূর একাডেমি', nameEn: 'Noor Academy', tagline: 'স্কুল ও মাদরাসা শিক্ষা একসাথে', address: 'নমুনা ঠিকানা, মৌলভীবাজার', phone: '01700-000000', year: '২০২৬ শিক্ষাবর্ষ' },
    students, teachers: TEACHERS, invoices, attendance, marks,
    resultPublished: true,
    admissions: [
      { id: 'adm1', name: 'Yusuf Ali', nameBn: 'ইউসুফ আলী', classId: 'c6', guardian: 'মো. ইব্রাহিম আলী', phone: '01712345678', address: 'নমুনা গ্রাম', status: 'pending', date: dateOffset(1) },
      { id: 'adm2', name: 'Maryam Akter', nameBn: 'মারইয়াম আক্তার', classId: 'c7', guardian: 'মো. হারুন অর রশিদ', phone: '01812345678', address: 'নমুনা পাড়া', status: 'pending', date: dateOffset(2) },
      { id: 'adm3', name: 'Ibrahim Khalil', nameBn: 'ইব্রাহিম খলিল', classId: 'c8', guardian: 'মো. সাইফুল ইসলাম', phone: '01912345678', address: 'নমুনা বাজার', status: 'pending', date: dateOffset(3) },
    ],
    notices: [
      { id: 'n1', title: 'বার্ষিক পরীক্ষার রুটিন প্রকাশ', body: 'আগামী সপ্তাহ থেকে বার্ষিক পরীক্ষা শুরু হবে। রুটিন অফিস ও নোটিশ বোর্ডে দেওয়া হয়েছে।', date: dateOffset(1), pinned: true },
      { id: 'n2', title: 'অভিভাবক সভা', body: 'শুক্রবার সকাল ১০টায় অভিভাবক সভা অনুষ্ঠিত হবে। সকল অভিভাবককে উপস্থিত থাকার অনুরোধ করা হলো।', date: dateOffset(3), pinned: true },
      { id: 'n3', title: 'হিফজ প্রতিযোগিতা', body: 'আন্তঃশ্রেণি হিফজ প্রতিযোগিতায় অংশ নিতে আগ্রহী শিক্ষার্থীরা শ্রেণি শিক্ষকের কাছে নাম জমা দাও।', date: dateOffset(5), pinned: false },
      { id: 'n4', title: 'শীতকালীন ছুটি', body: 'শীতকালীন ছুটির তারিখ পরে জানানো হবে।', date: dateOffset(8), pinned: false },
    ],
    routine: seedRoutine(),
    courses: [
      {
        id: 'course-math', title: 'গণিত: বীজগণিতের ভিত্তি', en: 'Math: Algebra Basics', classId: 'c8', teacherId: 't2', color: '#0B1F3A',
        lessons: [
          { id: 'l1', title: 'চলক ও রাশি পরিচিতি', mins: 12, body: 'চলক মানে এমন একটি প্রতীক যার মান বদলাতে পারে। যেমন x + 5 রাশিতে x হলো চলক, 5 হলো ধ্রুবক। আজ আমরা রাশির পদ, সহগ আর ধ্রুবক চেনা শিখবো।' },
          { id: 'l2', title: 'সমীকরণ সমাধান', mins: 15, body: 'সমীকরণের দুই পাশে একই কাজ করলে সমতা ঠিক থাকে। x + 7 = 15 হলে দুই পাশ থেকে 7 বিয়োগ করে x = 8 পাই।' },
          { id: 'l3', title: 'বর্গের সূত্র', mins: 14, body: '(a + b)² = a² + 2ab + b²। এই সূত্র দিয়ে বড় সংখ্যার বর্গ সহজে বের করা যায়, যেমন 102² = (100+2)² = 10404।' },
        ],
        quiz: [
          { q: 'x + 7 = 15 হলে x = কত?', options: ['6', '8', '9', '22'], answer: 1 },
          { q: '(a + b)² = ?', options: ['a² + b²', 'a² + 2ab + b²', 'a² − 2ab + b²', '2a + 2b'], answer: 1 },
          { q: '3x রাশিতে x-এর সহগ কত?', options: ['x', '1', '3', '0'], answer: 2 },
          { q: '2x = 18 হলে x = ?', options: ['7', '8', '9', '36'], answer: 2 },
        ],
      },
      {
        id: 'course-arabic', title: 'আরবি: কুরআন তিলাওয়াত ও তাজবিদ', en: 'Arabic: Tajwid Basics', classId: 'c8', teacherId: 't1', color: '#7A4A12',
        lessons: [
          { id: 'l1', title: 'মাখরাজ পরিচিতি', mins: 10, body: 'মাখরাজ হলো মুখের সেই জায়গা যেখান থেকে হরফ উচ্চারিত হয়। সঠিক মাখরাজ থেকে উচ্চারণই তাজবিদের প্রথম ধাপ।' },
          { id: 'l2', title: 'নূন সাকিনের নিয়ম', mins: 16, body: 'নূন সাকিনের পর হরফ অনুযায়ী ইজহার, ইদগাম, ইকলাব ও ইখফা — এই চার নিয়ম প্রযোজ্য হয়।' },
          { id: 'l3', title: 'মাদের প্রকার', mins: 12, body: 'মাদ মানে টেনে পড়া। মাদে আসলি এক আলিফ পরিমাণ টানতে হয়।' },
        ],
        quiz: [
          { q: 'মাখরাজ বলতে কী বোঝায়?', options: ['হরফের আকার', 'হরফ উচ্চারণের জায়গা', 'হরফের সংখ্যা', 'আয়াতের শেষ'], answer: 1 },
          { q: 'নূন সাকিনের নিয়ম কয়টি?', options: ['২টি', '৩টি', '৪টি', '৫টি'], answer: 2 },
          { q: 'মাদে আসলি কতটুকু টানতে হয়?', options: ['এক আলিফ', 'দুই আলিফ', 'চার আলিফ', 'টানা যায় না'], answer: 0 },
        ],
      },
      {
        id: 'course-ict', title: 'ICT: কম্পিউটারের মৌলিক ধারণা', en: 'ICT: Computer Basics', classId: 'c9', teacherId: 't6', color: '#14315C',
        lessons: [
          { id: 'l1', title: 'হার্ডওয়্যার ও সফটওয়্যার', mins: 11, body: 'যা ছোঁয়া যায় তা হার্ডওয়্যার, আর যা দিয়ে কাজ করানো হয় তা সফটওয়্যার। CPU হলো কম্পিউটারের মস্তিষ্ক।' },
          { id: 'l2', title: 'ইন্টারনেট নিরাপত্তা', mins: 13, body: 'শক্ত পাসওয়ার্ড ব্যবহার করো, অচেনা লিংকে ক্লিক করো না, ব্যক্তিগত তথ্য শেয়ার করার আগে ভাবো।' },
          { id: 'l3', title: 'স্প্রেডশিট পরিচিতি', mins: 15, body: 'সারি ও কলামের ঘরে তথ্য সাজিয়ে যোগ, গড় ইত্যাদি হিসাব সহজে করা যায়।' },
        ],
        quiz: [
          { q: 'CPU-কে কী বলা হয়?', options: ['কম্পিউটারের মস্তিষ্ক', 'কম্পিউটারের চোখ', 'কম্পিউটারের হাত', 'কম্পিউটারের কান'], answer: 0 },
          { q: 'কোনটি হার্ডওয়্যার?', options: ['ব্রাউজার', 'কীবোর্ড', 'গেম', 'অ্যাপ'], answer: 1 },
          { q: 'শক্ত পাসওয়ার্ডে কী থাকা উচিত?', options: ['শুধু জন্মতারিখ', 'নিজের নাম', 'অক্ষর, সংখ্যা ও চিহ্নের মিশ্রণ', '123456'], answer: 2 },
        ],
      },
    ],
    progress: { [PARENT_STUDENT_ID]: { 'course-math': { done: ['l1', 'l2'], quizPct: 75 }, 'course-arabic': { done: ['l1'], quizPct: null } } },
    feeStructure: Object.fromEntries(CLASSES.map(c => [c.id, c.fee])),
  }
}
