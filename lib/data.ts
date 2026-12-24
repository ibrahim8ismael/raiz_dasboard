/**
 * Sample data for one student. Nothing here is real.
 * Replace these exports with calls to the Raiz backend when it exists.
 */
import { x, type Text } from "./i18n";

export type Tone = "green" | "sky" | "peach" | "blue" | "yellow";
export type SubjectId = "math" | "science" | "arabic" | "english";

/** Name and class come from onboarding, see lib/profile.ts. */
export const student = { grade: x("الصف الثاني الإعدادي", "Grade 8"), defaultClass: "8b" };

/** The school day this sample describes: Thursday 24 December 2026. */
export const today = { date: 24, dayIndex: 4, label: x("الخميس 24 ديسمبر", "Thursday 24 December") };

/* ---------------------------------------------------------------- subjects */

export const subjects: Record<SubjectId, { name: Text; glyph: string; tone: Tone; teacher: Text }> = {
  math: { name: x("الرياضيات", "Maths"), glyph: "x²", tone: "green", teacher: x("أ. هالة سمير", "Ms Hala Samir") },
  science: { name: x("العلوم", "Science"), glyph: "H₂", tone: "sky", teacher: x("أ. كريم فؤاد", "Mr Karim Fouad") },
  arabic: { name: x("اللغة العربية", "Arabic"), glyph: "ض", tone: "peach", teacher: x("أ. نادية حسن", "Ms Nadia Hassan") },
  english: { name: x("اللغة الإنجليزية", "English"), glyph: "Aa", tone: "blue", teacher: x("أ. يوسف عادل", "Mr Youssef Adel") },
};
export const subjectIds = Object.keys(subjects) as SubjectId[];

/* ----------------------------------------------------------------- lessons */

export type Lesson = {
  id: string;
  kind: "lesson" | "quiz" | "exam";
  title: Text;
  goals: Text[];
  /** Set when the class has not reached this lesson yet. It stays locked until then. */
  opens?: Text;
};
export type Unit = { title: Text; lessons: Lesson[] };

const lesson = (id: string, title: Text, goals: Text[], opens?: Text): Lesson => ({
  id, kind: "lesson", title, goals, opens,
});
const quiz = (id: string, title: Text, goals: Text[], opens?: Text): Lesson => ({
  id, kind: "quiz", title, goals, opens,
});
const exam = (id: string, title: Text, goals: Text[], opens: Text): Lesson => ({
  id, kind: "exam", title, goals, opens,
});

const sunday = x("الأحد 27 ديسمبر", "Sunday 27 December");
const tuesday = x("الثلاثاء 29 ديسمبر", "Tuesday 29 December");
const january = x("الأسبوع الأول من يناير", "the first week of January");

export const units: Record<SubjectId, Unit[]> = {
  math: [
    {
      title: x("الأعداد الحقيقية", "Real numbers"),
      lessons: [
        lesson("cube-roots", x("الجذر التكعيبي", "Cube roots"), [
          x("أوجد الجذر التكعيبي لعدد نسبي", "Find the cube root of a rational number"),
          x("حل معادلات مثل س³ = 27", "Solve equations such as x³ = 27"),
        ]),
        lesson("irrational", x("الأعداد غير النسبية", "Irrational numbers"), [
          x("فرّق بين العدد النسبي وغير النسبي", "Tell rational and irrational numbers apart"),
          x("قدّر قيمة √2 بين عددين", "Estimate √2 between two numbers"),
        ]),
        quiz("real-quiz", x("اختبار قصير: الجذور", "Short quiz: roots"), [
          x("راجع الجذر التربيعي والتكعيبي", "Review square and cube roots"),
        ]),
        lesson("intervals", x("الفترات", "Intervals"), [
          x("اكتب الفترة بالرموز وارسمها على خط الأعداد", "Write an interval and draw it on the number line"),
          x("أوجد اتحاد فترتين وتقاطعهما", "Find the union and intersection of two intervals"),
        ]),
        lesson("square-ops", x("العمليات على الجذور التربيعية", "Working with square roots"), [
          x("اجمع الجذور المتشابهة واطرحها", "Add and subtract like roots"),
          x("اجعل المقام عدداً نسبياً", "Rationalise a denominator"),
        ], sunday),
        exam("real-exam", x("اختبار الوحدة", "Unit exam"), [
          x("راجع كل دروس الأعداد الحقيقية", "Review every lesson on real numbers"),
        ], tuesday),
      ],
    },
    {
      title: x("العلاقة بين متغيرين", "Relations between two variables"),
      lessons: [
        lesson("linear", x("العلاقة الخطية", "Linear relations"), [
          x("أوجد أزواجاً مرتبة تحقق العلاقة", "Find ordered pairs that satisfy a relation"),
        ], january),
        lesson("slope", x("ميل الخط المستقيم", "Slope of a line"), [
          x("احسب الميل من نقطتين", "Work out the slope from two points"),
        ], january),
        exam("relations-exam", x("اختبار الوحدة", "Unit exam"), [
          x("راجع العلاقة الخطية والميل", "Review linear relations and slope"),
        ], january),
      ],
    },
  ],
  science: [
    {
      title: x("دورية العناصر وخواصها", "The periodic table"),
      lessons: [
        lesson("classify", x("محاولات تصنيف العناصر", "Sorting the elements"), [
          x("قارن بين جدول مندليف وجدول موزلي", "Compare Mendeleev’s and Moseley’s tables"),
        ]),
        lesson("trends", x("تدرج خواص العناصر", "Trends in the table"), [
          x("صف كيف يتغير الحجم الذري في الدورة", "Describe how atomic size changes across a period"),
        ]),
        lesson("groups", x("المجموعات الرئيسية", "The main groups"), [
          x("اذكر خواص الأقلاء والهالوجينات", "Name the properties of alkali metals and halogens"),
        ], sunday),
        exam("table-exam", x("اختبار الوحدة", "Unit exam"), [
          x("راجع الجدول الدوري كاملاً", "Review the whole periodic table"),
        ], january),
      ],
    },
    {
      title: x("الماء", "Water"),
      lessons: [
        lesson("water-properties", x("خواص الماء", "Properties of water"), [
          x("فسّر لماذا يطفو الثلج على الماء", "Explain why ice floats on water"),
        ], january),
        lesson("water-pollution", x("تلوث الماء", "Water pollution"), [
          x("اذكر أسباب تلوث الماء وطرق حمايته", "Name causes of water pollution and ways to prevent it"),
        ], january),
      ],
    },
  ],
  arabic: [
    {
      title: x("القراءة والنحو", "Reading and grammar"),
      lessons: [
        lesson("subject-predicate", x("المبتدأ والخبر", "Subject and predicate"), [
          x("حدد المبتدأ والخبر في الجملة", "Find the subject and predicate in a sentence"),
        ]),
        lesson("kana", x("كان وأخواتها", "Kana and its sisters"), [
          x("أعرب اسم كان وخبرها", "Parse the noun and predicate of kana"),
        ]),
        quiz("grammar-quiz", x("اختبار قصير: الجملة الاسمية", "Short quiz: nominal sentences"), [
          x("راجع المبتدأ والخبر وكان", "Review subject, predicate and kana"),
        ]),
        exam("arabic-exam", x("اختبار الوحدة", "Unit exam"), [
          x("راجع القراءة والنحو", "Review reading and grammar"),
        ], tuesday),
      ],
    },
    {
      title: x("إنَّ وأخواتها", "Inna and its sisters"),
      lessons: [
        lesson("inna", x("عمل إنَّ وأخواتها", "How inna works"), [
          x("قارن بين عمل كان وعمل إنَّ", "Compare what kana and inna do"),
        ], january),
        lesson("inna-writing", x("تعبير: مدينتي", "Writing: my city"), [
          x("اكتب فقرة تستخدم فيها إنَّ وكان", "Write a paragraph that uses inna and kana"),
        ], january),
      ],
    },
  ],
  english: [
    {
      title: x("عادات صحية", "Healthy habits"),
      lessons: [
        lesson("should", x("النصيحة باستخدام should", "Giving advice with should"), [
          x("اكتب خمس نصائح صحية", "Write five pieces of health advice"),
        ]),
        lesson("reading-food", x("قراءة: ماذا نأكل؟", "Reading: what we eat"), [
          x("استخرج الفكرة الرئيسية من النص", "Find the main idea of the text"),
        ], sunday),
        exam("english-exam", x("اختبار الوحدة", "Unit exam"), [
          x("راجع الكلمات وقاعدة should", "Review the vocabulary and should"),
        ], january),
      ],
    },
    {
      title: x("السفر في مصر", "Travel in Egypt"),
      lessons: [
        lesson("past-simple", x("الماضي البسيط", "Past simple"), [
          x("احكِ عن رحلة قمت بها", "Tell the story of a trip you took"),
        ], january),
        lesson("reading-aswan", x("قراءة: يوم في أسوان", "Reading: a day in Aswan"), [
          x("أجب عن أسئلة من النص", "Answer questions about the text"),
        ], january),
      ],
    },
  ],
};

/** How many lessons the student has finished in each subject before today. */
export const finishedAtStart: Record<SubjectId, number> = { math: 3, science: 1, arabic: 2, english: 0 };

export const lessonsOf = (subject: SubjectId) => units[subject].flatMap((unit) => unit.lessons);

export const allLessons = subjectIds.flatMap((subject) =>
  lessonsOf(subject).map((item) => ({ ...item, subject })),
);

/* ---------------------------------------------------------------- homework */

export type Homework = {
  id: string;
  subject: SubjectId;
  lessonId: string;
  title: Text;
  due: Text;
  urgent?: boolean;
  /** Present once handed in. `score` stays empty until the teacher marks it. */
  handedIn?: { on: Text; score?: number; outOf: number; note?: Text };
};

export const homework: Homework[] = [
  {
    id: "hw-intervals", subject: "math", lessonId: "intervals", urgent: true,
    title: x("تمارين الفترات، صفحة 24", "Interval exercises, page 24"),
    due: x("اليوم، 8 مساءً", "Today, 8 pm"),
  },
  {
    id: "hw-trends", subject: "science", lessonId: "trends",
    title: x("رسم تدرج الحجم الذري", "Chart of atomic size"),
    due: sunday,
  },
  {
    id: "hw-advice", subject: "english", lessonId: "should",
    title: x("خمس نصائح لصديق مريض", "Five tips for a friend who is ill"),
    due: x("الاثنين 28 ديسمبر", "Monday 28 December"),
  },
  {
    id: "hw-kana", subject: "arabic", lessonId: "kana",
    title: x("إعراب عشر جمل", "Parse ten sentences"),
    due: x("22 ديسمبر", "22 December"),
    handedIn: { on: x("21 ديسمبر", "21 December"), outOf: 10 },
  },
  {
    id: "hw-irrational", subject: "math", lessonId: "irrational",
    title: x("تمارين الأعداد غير النسبية", "Irrational number exercises"),
    due: x("17 ديسمبر", "17 December"),
    handedIn: {
      on: x("16 ديسمبر", "16 December"), score: 9, outOf: 10,
      note: x("حل مرتب. راجع السؤال السابع مرة أخرى.", "Neat work. Look at question seven again."),
    },
  },
  {
    id: "hw-cube", subject: "math", lessonId: "cube-roots",
    title: x("تمارين الجذر التكعيبي", "Cube root exercises"),
    due: x("10 ديسمبر", "10 December"),
    handedIn: { on: x("9 ديسمبر", "9 December"), score: 8, outOf: 10 },
  },
  {
    id: "hw-classify", subject: "science", lessonId: "classify",
    title: x("مقارنة بين الجداول", "Comparing the tables"),
    due: x("13 ديسمبر", "13 December"),
    handedIn: { on: x("13 ديسمبر", "13 December"), score: 7, outOf: 10 },
  },
];

/* ------------------------------------------------------------------ grades */

export type Grade = { title: Text; score: number; outOf: number };

export const grades: Record<SubjectId, { items: Grade[]; note: Text }> = {
  math: {
    items: [
      { title: x("اختبار نوفمبر", "November test"), score: 27, outOf: 30 },
      { title: x("اختبار الجذور", "Roots quiz"), score: 9, outOf: 10 },
      { title: x("الواجبات", "Homework"), score: 17, outOf: 20 },
    ],
    note: x("خطوات الحل واضحة. الخطوة التالية: السرعة في الحل.", "Clear, well explained steps. Next: working faster."),
  },
  science: {
    items: [
      { title: x("اختبار نوفمبر", "November test"), score: 22, outOf: 30 },
      { title: x("تقرير المعمل", "Lab report"), score: 8, outOf: 10 },
      { title: x("الواجبات", "Homework"), score: 7, outOf: 10 },
    ],
    note: x("تقرير المعمل ممتاز. راجع رموز العناصر قبل الاختبار القادم.", "Excellent lab report. Review element symbols before the next test."),
  },
  arabic: {
    items: [
      { title: x("اختبار نوفمبر", "November test"), score: 26, outOf: 30 },
      { title: x("التعبير", "Composition"), score: 9, outOf: 10 },
    ],
    note: x("أسلوب جميل في التعبير. مزيد من التدريب على الإعراب سيفيد.", "Lovely writing. More parsing practice will help."),
  },
  english: {
    items: [
      { title: x("اختبار نوفمبر", "November test"), score: 28, outOf: 30 },
      { title: x("المحادثة", "Speaking"), score: 9, outOf: 10 },
    ],
    note: x("مشاركة ممتازة في كل حصة. أحسنت.", "Takes part in every class. Well done."),
  },
};

export const percent = (items: Grade[]) =>
  Math.round(
    (items.reduce((sum, item) => sum + item.score, 0) /
      items.reduce((sum, item) => sum + item.outOf, 0)) * 100,
  );

/* --------------------------------------------------------------- timetable */

export type Period =
  | { subject: SubjectId; time: string; room: Text; substitute?: Text; lessonId: string }
  | { break: Text; time: string };

const room = (n: number) => x(`فصل ${n}`, `Room ${n}`);
const lab = x("معمل العلوم", "Science lab");
const recess = { break: x("الفسحة", "Break"), time: "10:15" };

export const week: { day: Text; periods: Period[] }[] = [
  {
    day: x("الأحد", "Sun"),
    periods: [
      { subject: "arabic", time: "8:00", room: room(12), lessonId: "arabic-exam" },
      { subject: "math", time: "8:45", room: room(12), lessonId: "square-ops" },
      { subject: "english", time: "9:30", room: room(12), lessonId: "reading-food" },
      recess,
      { subject: "science", time: "10:45", room: lab, lessonId: "groups" },
    ],
  },
  {
    day: x("الاثنين", "Mon"),
    periods: [
      { subject: "math", time: "8:00", room: room(12), lessonId: "square-ops" },
      { subject: "english", time: "8:45", room: room(12), lessonId: "reading-food" },
      recess,
      { subject: "arabic", time: "10:45", room: room(12), lessonId: "arabic-exam" },
    ],
  },
  {
    day: x("الثلاثاء", "Tue"),
    periods: [
      { subject: "science", time: "8:00", room: lab, lessonId: "groups" },
      { subject: "math", time: "8:45", room: room(12), lessonId: "real-exam" },
      { subject: "arabic", time: "9:30", room: room(12), lessonId: "arabic-exam" },
      recess,
      { subject: "english", time: "10:45", room: room(12), lessonId: "reading-food" },
    ],
  },
  {
    day: x("الأربعاء", "Wed"),
    periods: [
      { subject: "english", time: "8:00", room: room(12), lessonId: "should" },
      { subject: "arabic", time: "8:45", room: room(12), lessonId: "kana" },
      recess,
      { subject: "math", time: "10:45", room: room(12), lessonId: "intervals" },
    ],
  },
  {
    day: x("الخميس", "Thu"),
    periods: [
      { subject: "math", time: "8:00", room: room(12), lessonId: "intervals" },
      {
        subject: "science", time: "8:45", room: lab, lessonId: "trends",
        substitute: x("أ. سلمى رضا، بدلاً من أ. كريم فؤاد", "Ms Salma Reda, covering for Mr Karim Fouad"),
      },
      { subject: "arabic", time: "9:30", room: room(12), lessonId: "grammar-quiz" },
      recess,
      { subject: "english", time: "10:45", room: room(12), lessonId: "should" },
    ],
  },
];

/* -------------------------------------------------------------- attendance */

/** December 2026 starts on a Tuesday. School runs Sunday to Thursday. */
export const month = {
  name: x("ديسمبر 2026", "December 2026"),
  days: 31,
  startsOn: 2,
  absences: { 3: x("غياب بعذر: زيارة الطبيب", "Excused: doctor’s visit") } as Record<number, Text>,
};

export const isSchoolDay = (date: number) => (date - 1 + month.startsOn) % 7 < 5;

/** Finished school days before today, newest first. */
const pastSchoolDays = Array.from({ length: today.date - 1 }, (_, i) => today.date - 1 - i).filter(isSchoolDay);
const firstGap = pastSchoolDays.findIndex((date) => date in month.absences);

export const streakBeforeToday = firstGap === -1 ? pastSchoolDays.length : firstGap;
export const presentBeforeToday = pastSchoolDays.filter((date) => !(date in month.absences)).length;

/* ------------------------------------------------------------ class league */

export const league = [
  { id: "8a", name: x("2/أ", "8A"), points: 1310 },
  { id: "8b", name: x("2/ب", "8B"), points: 1275 },
  { id: "8c", name: x("2/ج", "8C"), points: 1180 },
  { id: "8d", name: x("2/د", "8D"), points: 1040 },
];

export const pointsAtStart = 340;
export const pointsFor = { checkIn: 10, lesson: 10, homework: 20 };

/* -------------------------------------------------------------------- news */

export type NewsItem = { id: string; title: Text; body: Text; when: Text; tone: Tone; joinable?: boolean };

export const news: NewsItem[] = [
  {
    id: "science-fair", tone: "sky", joinable: true,
    title: x("معرض العلوم", "Science fair"),
    body: x("اعرض تجربتك أمام المدرسة. يمكنك المشاركة وحدك أو مع زميل.", "Show your experiment to the school, alone or with a classmate."),
    when: x("الأربعاء 13 يناير، 10 صباحاً", "Wednesday 13 January, 10 am"),
  },
  {
    id: "football", tone: "green", joinable: true,
    title: x("تدريب كرة القدم", "Football practice"),
    body: x("كل ثلاثاء بعد المدرسة في الملعب الكبير، للبنات والأولاد.", "Every Tuesday after school on the main pitch, girls and boys."),
    when: x("الثلاثاء، 2:30 مساءً", "Tuesdays, 2:30 pm"),
  },
  {
    id: "museum", tone: "peach", joinable: true,
    title: x("رحلة المتحف المصري الكبير", "Grand Egyptian Museum trip"),
    body: x("تحتاج الرحلة إلى موافقة ولي الأمر. سنرسل له الطلب بعد انضمامك.", "This trip needs a parent’s approval. They get the request after you join."),
    when: x("الخميس 14 يناير", "Thursday 14 January"),
  },
  {
    id: "break", tone: "yellow",
    title: x("إجازة نصف العام", "Mid-year break"),
    body: x("تعود الدراسة يوم الأحد 7 فبراير.", "Classes start again on Sunday 7 February."),
    when: x("من 23 يناير إلى 4 فبراير", "23 January to 4 February"),
  },
];

/* ----------------------------------------------------------------- canteen */

export type MenuItem = { id: string; name: Text; price: number; drawing: "wrap" | "pie" | "salad" | "juice" | "water" | "fruit" };

/** Prices and balance are in Egyptian pounds. */
export const canteenBalance = 120;
export const menu: MenuItem[] = [
  { id: "falafel", name: x("ساندوتش طعمية", "Falafel wrap"), price: 20, drawing: "wrap" },
  { id: "pie", name: x("فطيرة جبنة", "Cheese pie"), price: 25, drawing: "pie" },
  { id: "salad", name: x("سلطة خضراء", "Green salad"), price: 30, drawing: "salad" },
  { id: "juice", name: x("عصير برتقال", "Orange juice"), price: 25, drawing: "juice" },
  { id: "fruit", name: x("تفاحة", "Apple"), price: 10, drawing: "fruit" },
  { id: "water", name: x("مياه", "Water"), price: 7, drawing: "water" },
];

/* ----------------------------------------------------------------- support */

export const supportTopics: { id: string; label: Text }[] = [
  { id: "bullying", label: x("أحد يضايقني", "Someone is bothering me") },
  { id: "study", label: x("ضغط الدراسة", "School pressure") },
  { id: "friend", label: x("قلق على زميل", "Worried about a friend") },
  { id: "home", label: x("شيء في البيت", "Something at home") },
  { id: "other", label: x("شيء آخر", "Something else") },
];
