import { CSCA_EXAM_DATE } from "@/lib/constants/game";
import type { ExamSubject } from "@/lib/types";
import { differenceInDays, differenceInHours } from "date-fns";

export function getExamCountdown() {
  const now = new Date();
  const days = Math.max(0, differenceInDays(CSCA_EXAM_DATE, now));
  const hours = Math.max(0, differenceInHours(CSCA_EXAM_DATE, now) % 24);
  return { days, hours, date: CSCA_EXAM_DATE };
}

export const DEFAULT_EXAM_SUBJECTS: ExamSubject[] = [
  {
    id: "math",
    name: "Mathematics",
    mastery: 62,
    topics: [
      { id: "m1", name: "Calculus", status: "moderate", mastery: 55 },
      { id: "m2", name: "Linear Algebra", status: "weak", mastery: 38 },
      { id: "m3", name: "Probability", status: "strong", mastery: 78 },
    ],
  },
  {
    id: "physics",
    name: "Physics",
    mastery: 48,
    topics: [
      { id: "p1", name: "Mechanics", status: "moderate", mastery: 52 },
      { id: "p2", name: "Electromagnetism", status: "weak", mastery: 35 },
      { id: "p3", name: "Thermodynamics", status: "weak", mastery: 42 },
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    mastery: 71,
    topics: [
      { id: "c1", name: "Organic Chemistry", status: "strong", mastery: 82 },
      { id: "c2", name: "Inorganic Chemistry", status: "moderate", mastery: 65 },
      { id: "c3", name: "Physical Chemistry", status: "moderate", mastery: 58 },
    ],
  },
  {
    id: "chinese",
    name: "Chinese Language",
    mastery: 55,
    topics: [
      { id: "ch1", name: "Reading Comprehension", status: "moderate", mastery: 60 },
      { id: "ch2", name: "Grammar", status: "weak", mastery: 40 },
      { id: "ch3", name: "Writing", status: "moderate", mastery: 50 },
    ],
  },
];
