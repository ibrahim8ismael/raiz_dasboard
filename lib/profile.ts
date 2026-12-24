import { league, subjectIds, type SubjectId } from "./data";
import { x, type Text } from "./i18n";

/** Set when onboarding is finished. proxy.ts sends students without it to /welcome. */
export const profileCookie = "school-os-student";

export type Profile = {
  first: string;
  last: string;
  classId: string;
  /** The subject that opens first on the home page. */
  subject: SubjectId;
  /** Points the student wants to earn each day. */
  goal: number;
};

export const goals: { points: number; label: Text }[] = [
  { points: 10, label: x("خطوة خفيفة", "Light") },
  { points: 20, label: x("خطوة منتظمة", "Steady") },
  { points: 40, label: x("خطوة قوية", "Strong") },
];

export function readProfile(saved: unknown): Profile | null {
  const p = saved as Partial<Profile> | null;
  const valid =
    typeof p?.first === "string" &&
    typeof p.last === "string" &&
    league.some((row) => row.id === p.classId) &&
    subjectIds.includes(p.subject as SubjectId) &&
    goals.some((goal) => goal.points === p.goal);
  return valid ? (p as Profile) : null;
}
