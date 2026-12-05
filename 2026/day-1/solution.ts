import { puzzleInput } from "./input.ts";

const input = puzzleInput
  .replace(/[^\d\s]/g, "")
  .trim()
  .split(/\s+/)
  .map(Number);

function countRepetitions(numbers: number[]): [number, number][] {
  const groups = new Map<number, number>();

  for (const number of numbers) {
    const currentCount = groups.get(number);

    groups.set(number, currentCount ? currentCount + 1 : 1);
  }

  return [...groups];
}

function multiplyRepetitions(repetitions: [number, number][]): number {
  return repetitions.reduce((acc, [key]) => acc * key, 1);
}

const sortedRepetitionCounts = countRepetitions(input).sort(
  (a, b) => a[1] - b[1],
);

const solutionFirstPart = multiplyRepetitions(
  sortedRepetitionCounts.slice(sortedRepetitionCounts.length - 3),
);

const solutionSecondPart = multiplyRepetitions(
  sortedRepetitionCounts.slice(0, 3),
);

console.log(solutionFirstPart, solutionSecondPart);
