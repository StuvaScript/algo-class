/*
Example: [38, 75, 37, 40, 91, 23, 36, 58, 34]
minNum = 23
maxNum = 91
maxDiff = 91 - 23 = 68
*/

/*
pseudocode:
Assign a minNum and a maxNum to the first element of the array.
Loop through the array.
For each element compare if it's larger or smaller than the minNum and maxNum.
Update the variables based on size comparisons to each element
*/

// O(N) - linear time
function maxDiff(array: number[]): number | null {
  if (array.length < 2) {
    console.warn("Array must have at least two elements");
    return null;
  }

  let minNum: number = array[0];
  let maxNum: number = array[0];

  for (let i = 0; i < array.length; i++) {
    const currentElement = array[i];

    if (typeof currentElement !== "number") {
      console.warn("All elements in array need to be a number");
      return null;
    }

    if (currentElement < minNum) minNum = currentElement;
    if (currentElement > maxNum) maxNum = currentElement;
  }

  return maxNum - minNum;
}

// ``** TEST CASES **``
// ============================================================================
// ============================================================================
const array1 = [38, 75, 37, 40, 91, 23, 36, 58, 34];
const array2: [] = [];
const array3 = [333];
const array4 = [56, 23];
const array5 = [23, 56];
const array6 = [235, 467, 874, 237, 642, 478, 642, 340, 847];
const array7 = [2, 5, 8, "f", 7, 9];

const exArray1 = [7, 3, 9, 4];
const exArray2 = [2, 8, 5, 1, 10];
const exArray3 = [-5, -1, -9, 0, 3];
const exArray4 = [100, 50, 75, 5];

console.log("maxDiff:", maxDiff(array1));
console.log("maxDiff:", maxDiff(array2));
console.log("maxDiff:", maxDiff(array3));
console.log("maxDiff:", maxDiff(array4));
console.log("maxDiff:", maxDiff(array5));
console.log("maxDiff:", maxDiff(array6));
console.log("maxDiff:", maxDiff(array7));

console.log("maxDiff:", maxDiff(exArray1));
console.log("maxDiff:", maxDiff(exArray2));
console.log("maxDiff:", maxDiff(exArray3));
console.log("maxDiff:", maxDiff(exArray4));
