export type Grade = "HD" | "DN" | "CR" | "P" | "F";
export interface Progress
{
    topicsDone: number;
    currentGPA: number;
    totalTopics: number;
}

export interface BaselineMix {
  hd: number;
  rest: number;
  restGrade: Grade;
}