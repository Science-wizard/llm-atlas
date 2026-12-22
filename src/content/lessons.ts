import { LESSONS_1 } from "./lessonsPart1";
import { LESSONS_2 } from "./lessonsPart2";
import { LESSONS_3 } from "./lessonsPart3";
import type { Lesson } from "./lessonTypes";

export const ALL_LESSONS: Lesson[] = [...LESSONS_1, ...LESSONS_2, ...LESSONS_3];

export function lessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}
export function lessonsForModule(moduleId: string): Lesson[] {
  return ALL_LESSONS.filter((l) => l.moduleId === moduleId);
}
export function adjacent(id: string): { prev?: Lesson; next?: Lesson } {
  const i = ALL_LESSONS.findIndex((l) => l.id === id);
  return { prev: i > 0 ? ALL_LESSONS[i - 1] : undefined, next: i >= 0 && i < ALL_LESSONS.length - 1 ? ALL_LESSONS[i + 1] : undefined };
}
export function lessonHref(id: string): string {
  return `#/lesson/${id}`;
}
