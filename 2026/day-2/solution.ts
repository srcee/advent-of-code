import { puzzleInput } from "./input.ts";

const colors = "roygbv";
const startingColor = "r";

function countDistance(program: string) {
  let totalDistance: number = 0;
  let lastWaypointIndex = 0;
  for (let i = 0; i < program.length; i++) {
    const currentColor = program.charAt(i);

    const currentWaypointIndex = colors.indexOf(currentColor);

    let nextDistance: number = 0;
    if (currentWaypointIndex === lastWaypointIndex) {
      nextDistance = colors.length;
    } else if (currentWaypointIndex > lastWaypointIndex) {
      nextDistance = currentWaypointIndex - lastWaypointIndex;
    } else {
      nextDistance = colors.length - lastWaypointIndex + currentWaypointIndex;
    }

    totalDistance += nextDistance;
    lastWaypointIndex = currentWaypointIndex;
  }

  return totalDistance;
}

function rearrangeProgram(program: string) {
  let newProgram: string = "";

  const colorsCountMap = new Map<string, number>();
  const sortedProgram = program.split("").sort();
  colors.split("").forEach((color) => {
    const firstIndex = sortedProgram.indexOf(color);
    const lastIndex = sortedProgram.lastIndexOf(color);

    if (firstIndex === -1) {
      colorsCountMap.set(color, 0);
    } else {
      colorsCountMap.set(color, lastIndex - firstIndex + 1);
      sortedProgram.splice(firstIndex, lastIndex - firstIndex + 1);
    }
  });

  rearrangeColors(colors, startingColor).forEach((color) => {
    const nextBatch = color.repeat(colorsCountMap.get(color) ?? 0);
    newProgram += nextBatch;
  });

  return newProgram;
}

function rearrangeColors(colors: string, startingColor: string) {
  const startingColorIndex = colors.indexOf(startingColor);
  const colorsArray = colors.split("");
  const before = colorsArray.slice(0, startingColorIndex);
  const after = colorsArray.slice(startingColorIndex + 1);

  const rearrangedColors = [...after, ...before, startingColor].reverse();
  console.log(rearrangedColors);
  return rearrangedColors;
}

const solutionFirstPart = countDistance(puzzleInput);

const solutionSecondPart = countDistance(rearrangeProgram(puzzleInput));

console.log(solutionFirstPart, solutionSecondPart);
