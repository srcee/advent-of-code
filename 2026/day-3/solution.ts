import { puzzleInput } from "./input.ts";

const inputMap = puzzleInput.split("\n");

interface TreePosition {
  line: number;
  index: number;
}

function countSquares(map: string[]) {
  let squaresCount = 0;
  for (let lineIndex = 0; lineIndex < map.length; lineIndex++) {
    const treesIndexes = getTreeIndexes(map[lineIndex]);

    for (let treeIndex = 0; treeIndex < treesIndexes.length; treeIndex++) {
      if (treeIndex === treesIndexes.length - 1) break;

      const currentTopLeftCornerIndex = treesIndexes[treeIndex];
      for (
        let rightCornerTreeIndex = treeIndex + 1;
        rightCornerTreeIndex < treesIndexes.length;
        rightCornerTreeIndex++
      ) {
        const currentTopRightCornerIndex = treesIndexes[rightCornerTreeIndex];
        if (!currentTopRightCornerIndex) break;
        const distanceBetween =
          currentTopRightCornerIndex - currentTopLeftCornerIndex;
        const bottomLine = map[lineIndex + distanceBetween];

        if (!bottomLine) break;

        const bottomTreesLineIndexes = getTreeIndexes(bottomLine);
        if (
          bottomTreesLineIndexes.includes(currentTopLeftCornerIndex) &&
          bottomTreesLineIndexes.includes(currentTopRightCornerIndex)
        ) {
          squaresCount++;
        }
      }
    }
  }

  return squaresCount;
}

function createTreesIndexesMap(map: string[]) {
  return map.reduce((acc, curr, lineIndex) => {
    acc.set(lineIndex, getTreeIndexes(curr));

    return acc;
  }, new Map<number, number[]>());
}

function getAllTreePositions(map: Map<number, number[]>): TreePosition[] {
  const treePositions: TreePosition[] = [];

  for (const [line, indexes] of map) {
    for (const index of indexes) {
      treePositions.push({ line, index });
    }
  }

  return treePositions;
}

function countAllSquares(map: string[]) {
  const uniqueSquares = new Set<string>();
  const treeIndexesByLine = createTreesIndexesMap(map);
  const treePoints = createTreePointsSet(treeIndexesByLine);
  const treePositions = getAllTreePositions(treeIndexesByLine);

  for (let pointAIndex = 0; pointAIndex < treePositions.length; pointAIndex++) {
    const pointA = treePositions[pointAIndex];

    for (
      let pointBIndex = pointAIndex + 1;
      pointBIndex < treePositions.length;
      pointBIndex++
    ) {
      const pointB = treePositions[pointBIndex];
      const squareKeys = getSquareKeysFromAB(pointA, pointB, treePoints);

      for (const squareKey of squareKeys) {
        uniqueSquares.add(squareKey);
      }
    }
  }

  return uniqueSquares.size;
}

function treePointKey(line: number, index: number): string {
  return line + "," + index;
}

function createTreePointsSet(map: Map<number, number[]>): Set<string> {
  const points = new Set<string>();

  for (const [line, indexes] of map) {
    for (const index of indexes) {
      points.add(treePointKey(line, index));
    }
  }

  return points;
}

function getSquareKeysFromAB(
  pointA: TreePosition,
  pointB: TreePosition,
  points: Set<string>,
): string[] {
  const indexDelta = pointB.index - pointA.index;
  const lineDelta = pointB.line - pointA.line;

  if (indexDelta === 0 && lineDelta === 0) {
    return [];
  }

  const keys: string[] = [];

  const pointCOptionALine = pointB.line + indexDelta;
  const pointCOptionAIndex = pointB.index - lineDelta;
  const pointDOptionALine = pointA.line + indexDelta;
  const pointDOptionAIndex = pointA.index - lineDelta;

  if (
    points.has(treePointKey(pointCOptionALine, pointCOptionAIndex)) &&
    points.has(treePointKey(pointDOptionALine, pointDOptionAIndex))
  ) {
    keys.push(
      buildSquareKey(
        pointA,
        pointB,
        { line: pointCOptionALine, index: pointCOptionAIndex },
        { line: pointDOptionALine, index: pointDOptionAIndex },
      ),
    );
  }

  const pointCOptionBLine = pointB.line - indexDelta;
  const pointCOptionBIndex = pointB.index + lineDelta;
  const pointDOptionBLine = pointA.line - indexDelta;
  const pointDOptionBIndex = pointA.index + lineDelta;

  if (
    points.has(treePointKey(pointCOptionBLine, pointCOptionBIndex)) &&
    points.has(treePointKey(pointDOptionBLine, pointDOptionBIndex))
  ) {
    keys.push(
      buildSquareKey(
        pointA,
        pointB,
        { line: pointCOptionBLine, index: pointCOptionBIndex },
        { line: pointDOptionBLine, index: pointDOptionBIndex },
      ),
    );
  }

  return keys;
}

function buildSquareKey(
  pointA: TreePosition,
  pointB: TreePosition,
  pointC: TreePosition,
  pointD: TreePosition,
): string {
  return [
    treePointKey(pointA.line, pointA.index),
    treePointKey(pointB.line, pointB.index),
    treePointKey(pointC.line, pointC.index),
    treePointKey(pointD.line, pointD.index),
  ]
    .sort()
    .join("|");
}

function getTreeIndexes(treesLine: string): number[] {
  const treesLineArray = treesLine.split("");
  return treesLineArray
    .map((value, index) => (value === "#" ? index : null))
    .filter((value): value is number => value !== null);
}

const solutionFirstPart = countSquares(inputMap);
const solutionSecondPart = countAllSquares(inputMap);

console.log(solutionFirstPart, solutionSecondPart);
