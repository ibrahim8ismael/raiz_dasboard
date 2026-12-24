/**
 * Sample practice questions. Teachers should review and replace them.
 * Only lessons the class has reached have questions.
 */
import type { MenuItem } from "./data";
import { x, type Text } from "./i18n";

export type Question =
  | { kind: "choice"; ask: Text; options: { label: Text; drawing?: MenuItem["drawing"] }[]; answer: number }
  | { kind: "pairs"; ask: Text; pairs: [Text, Text][] }
  | { kind: "write"; ask: Text; show: Text; answers: string[] };

/** Keeps maths reading left to right inside an Arabic sentence. */
const m = (maths: string) => `\u2066${maths}\u2069`;
/** The same text in both languages. */
const same = (text: string) => x(text, text);
const maths = (text: string) => same(m(text));

const choice = (ask: Text, options: Text[], answer: number): Question => ({
  kind: "choice", ask, options: options.map((label) => ({ label })), answer,
});
const pairs = (ask: Text, list: [Text, Text][]): Question => ({ kind: "pairs", ask, pairs: list });
const write = (ask: Text, show: Text, ...answers: string[]): Question => ({ kind: "write", ask, show, answers });

const matchValue = x("وصّل كل جذر بقيمته", "Match each root to its value");
const matchSymbol = x("وصّل كل رمز باسم العنصر", "Match each symbol to its element");

export const questions: Record<string, Question[]> = {
  /* Maths */
  "cube-roots": [
    choice(x("ما الجذر التكعيبي للعدد 27؟", "What is the cube root of 27?"), [maths("9"), maths("3"), maths("6")], 1),
    write(x("أوجد العدد الناقص", "Find the missing number"), maths("?³ = 64"), "4"),
    pairs(matchValue, [
      [maths("∛8"), maths("2")], [maths("∛125"), maths("5")], [maths("∛1000"), maths("10")], [maths("∛−1"), maths("−1")],
    ]),
    choice(x(`ما قيمة ${m("∛−8")}؟`, `What is ${m("∛−8")}?`), [maths("−2"), maths("2"), x("ليس له قيمة", "It has no value")], 0),
  ],
  irrational: [
    choice(x("أي عدد غير نسبي؟", "Which number is irrational?"), [maths("√9"), maths("0.5"), maths("√5")], 2),
    choice(x(`بين أي عددين يقع ${m("√2")}؟`, `Which two numbers is ${m("√2")} between?`), [x("1 و 2", "1 and 2"), x("0 و 1", "0 and 1"), x("2 و 3", "2 and 3")], 0),
    pairs(matchValue, [
      [maths("√16"), maths("4")], [maths("√49"), maths("7")], [maths("√81"), maths("9")], [maths("√100"), maths("10")],
    ]),
    write(x("ما أكبر عدد صحيح أصغر من هذا العدد؟", "What is the largest whole number below this one?"), maths("√10"), "3"),
  ],
  "real-quiz": [
    choice(x(`ما قيمة ${m("√144")}؟`, `What is ${m("√144")}?`), [maths("14"), maths("72"), maths("12")], 2),
    write(x("اكتب القيمة", "Write the value"), maths("∛216"), "6"),
    pairs(matchValue, [
      [maths("√25"), maths("5")], [maths("∛27"), maths("3")], [maths("√64"), maths("8")], [maths("∛64"), maths("4")],
    ]),
    choice(x("أي عدد نسبي؟", "Which number is rational?"), [maths("√36"), maths("√7"), maths("∛9")], 0),
  ],
  intervals: [
    choice(x("أي فترة تحتوي على العدد 5؟", "Which interval contains 5?"), [maths("[2, 5["), maths("[2, 5]"), maths("]5, 8]")], 1),
    choice(x("أي فترة تعني: أكبر من 1 وأصغر من 4؟", "Which interval means greater than 1 and less than 4?"), [maths("]1, 4["), maths("[1, 4]"), maths("[1, 4[")], 0),
    write(x("كم عدداً صحيحاً في هذه الفترة؟", "How many whole numbers are in this interval?"), maths("[1, 4]"), "4"),
    choice(x(`ما تقاطع ${m("[1, 5]")} و ${m("[3, 8]")}؟`, `What is the intersection of ${m("[1, 5]")} and ${m("[3, 8]")}?`), [maths("[1, 8]"), maths("[5, 8]"), maths("[3, 5]")], 2),
    choice(x(`ما اتحاد ${m("[0, 2]")} و ${m("[2, 6]")}؟`, `What is the union of ${m("[0, 2]")} and ${m("[2, 6]")}?`), [maths("[0, 6]"), maths("{2}"), maths("[2, 6]")], 0),
  ],

  /* Science */
  classify: [
    choice(x("كيف رتب مندليف العناصر؟", "How did Mendeleev order the elements?"), [x("حسب اللون", "By colour"), x("حسب الكتلة الذرية", "By atomic mass"), x("حسب العدد الذري", "By atomic number")], 1),
    choice(x("كيف رتب موزلي العناصر؟", "How did Moseley order the elements?"), [x("حسب العدد الذري", "By atomic number"), x("حسب الكتلة الذرية", "By atomic mass"), x("حسب الاسم", "By name")], 0),
    pairs(matchSymbol, [
      [same("H"), x("هيدروجين", "Hydrogen")], [same("O"), x("أكسجين", "Oxygen")], [same("Na"), x("صوديوم", "Sodium")], [same("C"), x("كربون", "Carbon")],
    ]),
    write(x("اكتب العدد", "Write the number"), x("كم دورة في الجدول الدوري الحديث؟", "How many periods are in the modern periodic table?"), "7"),
  ],
  trends: [
    choice(x("ماذا يحدث للحجم الذري عبر الدورة من اليسار إلى اليمين؟", "What happens to atomic size from left to right across a period?"), [x("يزيد", "It grows"), x("لا يتغير", "It stays the same"), x("يقل", "It shrinks")], 2),
    choice(x("ماذا يحدث للحجم الذري كلما نزلنا في المجموعة؟", "What happens to atomic size going down a group?"), [x("يزيد", "It grows"), x("يقل", "It shrinks"), x("لا يتغير", "It stays the same")], 0),
    pairs(matchSymbol, [
      [same("Li"), x("ليثيوم", "Lithium")], [same("Mg"), x("ماغنسيوم", "Magnesium")], [same("Cl"), x("كلور", "Chlorine")], [same("K"), x("بوتاسيوم", "Potassium")],
    ]),
    choice(x("أي عنصر ذرته أكبر؟", "Which element has the largest atom?"), [x("الكلور", "Chlorine"), x("الصوديوم", "Sodium"), x("الماغنسيوم", "Magnesium")], 1),
  ],

  /* Arabic: the language being studied stays Arabic in both versions. */
  "subject-predicate": [
    choice(x("ما المبتدأ في «العلمُ نورٌ»؟", "What is the subject in «العلمُ نورٌ»؟"), [same("نورٌ"), same("العلمُ"), x("لا يوجد", "There is none")], 1),
    choice(x("ما الخبر في «السماءُ صافيةٌ»؟", "What is the predicate in «السماءُ صافيةٌ»؟"), [same("صافيةٌ"), same("السماءُ"), x("لا يوجد", "There is none")], 0),
    pairs(x("وصّل كل مبتدأ بخبره", "Match each subject to its predicate"), [
      [same("الشمسُ"), same("مشرقةٌ")], [same("الجوُّ"), same("معتدلٌ")], [same("الطلابُ"), same("مجتهدون")], [same("الحديقتانِ"), same("واسعتانِ")],
    ]),
    choice(x("ما حكم المبتدأ والخبر؟", "Which case do the subject and predicate take?"), [same("النصب"), same("الجر"), same("الرفع")], 2),
  ],
  kana: [
    choice(x("ماذا نسمي المبتدأ بعد دخول كان؟", "What is the subject called after كان?"), [same("اسم كان"), same("خبر كان"), same("فاعل كان")], 0),
    choice(x("أكمل: كان الجوُّ ...", "Complete: كان الجوُّ ..."), [same("معتدلٌ"), same("معتدلٍ"), same("معتدلاً")], 2),
    choice(x("أي كلمة من أخوات كان؟", "Which word is a sister of كان?"), [same("لكنَّ"), same("أصبحَ"), same("في")], 1),
    pairs(x("وصّل كل فعل بوقته", "Match each verb to its time of day"), [
      [same("أصبحَ"), x("الصباح", "Morning")], [same("أمسى"), x("المساء", "Evening")], [same("ظلَّ"), x("النهار", "Daytime")], [same("باتَ"), x("الليل", "Night")],
    ]),
  ],
  "grammar-quiz": [
    choice(x("ما الخبر في «الطلابُ في الفصلِ»؟", "What is the predicate in «الطلابُ في الفصلِ»؟"), [same("الطلابُ"), same("في الفصلِ"), x("لا يوجد", "There is none")], 1),
    choice(x("أكمل: أصبح الولدُ ...", "Complete: أصبح الولدُ ..."), [same("نشيطاً"), same("نشيطٌ"), same("نشيطٍ")], 0),
    choice(x("ما حكم خبر كان؟", "Which case does the predicate of كان take?"), [same("الرفع"), same("الجر"), same("النصب")], 2),
    write(x("أكمل بفعل يبدأ بحرف الكاف", "Complete with a verb that starts with ك"), same("... الجوُّ ممطراً أمس"), "كان"),
  ],

  /* English */
  should: [
    {
      kind: "choice",
      ask: x("أي صورة تعني «apple»؟", "Which picture means “تفاحة”?"),
      options: [
        { label: x("سلطة", "Salad"), drawing: "salad" },
        { label: x("تفاحة", "Apple"), drawing: "fruit" },
        { label: x("عصير", "Juice"), drawing: "juice" },
        { label: x("مياه", "Water"), drawing: "water" },
      ],
      answer: 1,
    },
    choice(x("أكمل: You look tired. You ... rest.", "Complete: You look tired. You ... rest."), [same("shouldn’t"), same("should to"), same("should")], 2),
    write(x("اكتب الكلمة الناقصة", "Write the missing word"), same("You ... eat too many sweets."), "shouldn't", "should not"),
    pairs(x("وصّل كل مشكلة بالنصيحة", "Match each problem to its advice"), [
      [same("I’m thirsty."), same("Drink some water.")], [same("I’m tired."), same("Go to bed early.")], [same("I have a toothache."), same("See a dentist.")], [same("I’m cold."), same("Put on a jacket.")],
    ]),
  ],
};

/** Ignores case, spaces, vowel marks, curly quotes and Arabic digits. */
const tidy = (text: string) =>
  text
    .replace(/[\u064b-\u0652\u0640\u2066-\u2069]/g, "")
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[‘’`]/g, "'")
    .replace(/−/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

export const isRight = (typed: string, answers: string[]) => answers.some((answer) => tidy(answer) === tidy(typed));
