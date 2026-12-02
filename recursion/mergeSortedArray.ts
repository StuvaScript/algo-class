// Merge two sorted arrays recursively so that they form one sorted array. We began it in class, please finish this for homework
// mergeSortedArrays
// [0,2,3,5,9]
// [1,2,4,6,7,10]
// merge: [0,1,2,2,3,4,5,6,7,9,10]

function mergeSortedArrays(arr1: number[], arr2: number[]): number[] {
  const arr1Ind = 0;
  const arr2Ind = 0;
  return mergeSortedArraysRecursively(arr1, arr1Ind, arr2, arr2Ind, []);
}

function mergeSortedArraysRecursively(
  arr1: number[],
  arr1Ind: number,
  arr2: number[],
  arr2Ind: number,
  mergedArr: number[],
): number[] {
  // base cases
  // If the index goes past the length of array1
  if (arr1Ind >= arr1.length) {
    // Take the rest of array2 which is longer than array1
    const remainingToMerge = arr2.slice(arr2Ind);
    // Add the rest of array2 to the merged array
    return mergedArr.concat(remainingToMerge);
  }

  // If the index goes past the length of array2
  if (arr2Ind >= arr2.length) {
    // Take the rest of array1 which is longer than array2
    const remainingToMerge = arr1.slice(arr1Ind);
    // Add the rest of array1 to the merged array
    return mergedArr.concat(remainingToMerge);
  }

  // Add the smallest number out of array1 at arr1 index or array2 at arr2 index to the merged array
  mergedArr.push(Math.min(arr1[arr1Ind], arr2[arr2Ind]));

  // Call the recursive function and add 1 to the index of whichever number at the array indexes was smaller
  return mergeSortedArraysRecursively(
    arr1,
    arr1[arr1Ind] <= arr2[arr2Ind] ? arr1Ind + 1 : arr1Ind,
    arr2,
    arr2[arr2Ind] < arr1[arr1Ind] ? arr2Ind + 1 : arr2Ind,
    mergedArr,
  );
}

const arr1 = [0, 2, 3, 5, 9];
const arr2 = [1, 2, 4, 6, 7, 10];
// merge: [0,1,2,2,3,4,5,6,7,9,10]

console.log(mergeSortedArrays(arr1, arr2));

const arr3 = [20, 23, 34, 56, 93];
const arr4 = [13, 21, 34, 46, 67, 104];
// merge: [13,20,21,23,34,34,46,56,67,93,104]

console.log(mergeSortedArrays(arr3, arr4));
