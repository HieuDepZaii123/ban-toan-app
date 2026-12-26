import { new09Notes } from "./new09.ts";
import { thcsNotes } from "./thcs.ts";
import { thptNotes } from "./thpt.ts";
import { tieuHocExtraNotes } from "./extra-tieuHoc.ts";
import { newG46Notes } from "./newG46.ts";
import { lowerExtraNotes } from "./lowerExtra.ts";
import { newLowerNotes } from "./newLower.ts";
import { mathExtraNotes } from "./mathExtra.ts";
import { thptExtraNotes } from "./thptExtra.ts";
import { thptExtra2Notes } from "./thptExtra2.ts";
import { thpt1011Notes } from "./thpt1011.ts";
import { new08Notes } from "./new08.ts";
import { tieuHocNotes } from "./tieuHoc.ts";
import type { LessonNote, NoteBook } from "./types.ts";

const ALL: NoteBook = { ...tieuHocNotes, ...thcsNotes, ...thptNotes, ...thptExtraNotes, ...thptExtra2Notes, ...thpt1011Notes, ...mathExtraNotes, ...lowerExtraNotes, ...tieuHocExtraNotes, ...new09Notes };,
const ALL: NoteBook = { ...tieuHocNotes, ...thcsNotes, ...thptNotes, ...thptExtraNotes, ...thptExtra2Notes, ...thpt1011Notes, ...mathExtraNotes, ...lowerExtraNotes, ...tieuHocExtraNotes, ...new08Notes };,
const ALL: NoteBook = { ...tieuHocNotes, ...thcsNotes, ...thptNotes, ...thptExtraNotes, ...thptExtra2Notes, ...thpt1011Notes, ...mathExtraNotes, ...lowerExtraNotes, ...tieuHocExtraNotes, ...newG46Notes };,
const ALL: NoteBook = { ...tieuHocNotes, ...thcsNotes, ...thptNotes, ...thptExtraNotes, ...thptExtra2Notes, ...thpt1011Notes, ...mathExtraNotes, ...lowerExtraNotes, ...tieuHocExtraNotes, ...newLowerNotes };

export function noteFor(grade: number, lessonId: string): LessonNote | undefined {
  return ALL[`${grade}/${lessonId}`];
}

export function noteKeys(): string[] {
  return Object.keys(ALL);
}
