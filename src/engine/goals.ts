import {GRADE_POINTS} from "./gpa";
import type {Progress, Grade, BaselineMix} from "./types";
// import type { BaselineMix } from "./types";

function remainingPointsNeeded(progress: Progress, target: number): number {
  const currentPoints = progress.currentGPA * progress.topicsDone;
  const neededPoints = target * progress.totalTopics;
  return neededPoints - currentPoints;
}

export function requiredAverage(progress: Progress, target: number): number {
  const topicsRemaining = progress.totalTopics - progress.topicsDone;
  return remainingPointsNeeded(progress, target) / topicsRemaining;
}

export function maxGet(progress: Progress): number
{
    const {topicsDone, currentGPA, totalTopics} = progress;
    const topicsRemaining = totalTopics - topicsDone;

    const currentPoints = currentGPA * topicsDone;
    const maxPoints = currentPoints + GRADE_POINTS.HD * topicsRemaining;
    
    return maxPoints / totalTopics;
}

export function solveBaselineMix(
  progress: Progress,
  target: number,
  baseline: Grade
): BaselineMix {
  const topicsRemaining = progress.totalTopics - progress.topicsDone;
  const remainingPoints = remainingPointsNeeded(progress, target);
  const baselineValue = GRADE_POINTS[baseline];
  const hdValue = GRADE_POINTS.HD;

  const hd = Math.max(0, Math.ceil(
    (remainingPoints - topicsRemaining * baselineValue) / (hdValue - baselineValue)
  ));

  return {
    hd,
    rest: topicsRemaining - hd,
    restGrade: baseline,
  };
}

export function generateGradeMixes(progress: Progress, target: number): BaselineMix[]{
    const baselines: Grade[] = ["DN", "CR", "P"];
    return baselines.map((baseline) => solveBaselineMix(progress, target, baseline));
}