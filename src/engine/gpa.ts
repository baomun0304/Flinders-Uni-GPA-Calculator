import type {Grade} from "./types";

export const GRADE_POINTS: Record<Grade, number> = { "HD": 7, "DN" : 6, "CR": 5, "P": 4, "F" : 1.5};
export function calculateGPA(grades: Grade[]): number {
    const points = grades.map((g) => GRADE_POINTS[g]);
    const total = points.reduce((sum, p) => sum + p, 0);
    return total / grades.length;
}

