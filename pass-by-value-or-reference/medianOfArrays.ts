/*
* Problem:
Median of Two Sorted Arrays
Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.

The overall run time complexity should be O(log (m+n)).

* Input: 
nums1 = array of numbers
nums2 = array of numbers
* Output:  
number

* Example 1:
Input: nums1 = [1,3], nums2 = [2]
Output: 2.00000
Explanation: merged array = [1,2,3] and median is 2.

* Example 2:
Input: nums1 = [1,2], nums2 = [3,4]
Output: 2.50000
Explanation: merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.
 
* Constraints:
nums1.length == m
nums2.length == n
0 <= m <= 1000
0 <= n <= 1000
1 <= m + n <= 2000
-106 <= nums1[i], nums2[i] <= 106

* Edge Cases (if Constraints didn't exist):
What about empty arrays as inputs? There won't be any.
What about negative numbers? There could be negative numbers.

* Test cases:
nums1 = [1, 4, 7]
nums2 = [11, 15, 22]
output = 9.5

nums1 = [-24, -6, -5]
nums2 = [2, 14, 68]
output = -1.5

nums1 = [15, 42, 57]
nums2 = [85, 106]
output = 57

nums1 = [1, 2, 5]
nums2 = [8, 9]
output = 5

* Brute Force:
// Merge the arrays in order.
// This can be recursion.
// Have a recursive function that passes down the two arrays, and their two indexes, and the merged array.
// In each iteration, check which number is smaller, add it to the merged array, then call the recursive function while adding 1 to that smaller number's array index.
// Our base cases are when one index becomes greater than the length of the array minus one, we take the remainder of the other array and add it to the end of the merged array.



Once we've merge sorted the new array, we check to see if the array has an even or odd amound of elements in it.
We say arr.length % 2 === 0 to see if theres any remainder. If not it's an even number.

For odd number arrays the median is the middle number.
So array.length / 2 then round down with Math.floor(). This is our index.
array[index] is our value to return.

For even numbers, divide the array by 2.
That value and that value minus one are the two middle indexes.
Add those two elements together and divide by 2 and that's our return value.
* Pseudocode:



*/

// O(N+M) linear time
function getMedianSortedArrs(arr1: number[], arr2: number[]): number {
  // merge sorted arrays
  const mergedArray = mergeSortedArrs(arr1, arr2);

  // Find the halfway index in the array
  const halfOfArray = mergedArray.length / 2;
  const isEven = mergedArray.length % 2 === 0;

  // For even number arrays
  if (isEven) {
    // These find our two middle elements in the array
    const lowerMidNum = mergedArray[halfOfArray - 1];
    const upperMidNum = mergedArray[halfOfArray];
    // This finds our median number
    return (lowerMidNum + upperMidNum) / 2;
  }

  // For odd number arrays
  // This finds our mid point index
  const midIndex = Math.floor(halfOfArray);
  // This finds our median number
  return mergedArray[midIndex];
}

function mergeSortedArrs(arr1: number[], arr2: number[]): number[] {
  let arr1Idx = 0;
  let arr2Idx = 0;
  let mergedArr: number[] = [];
  const loopLength = arr1.length + arr2.length;

  // O(N+M) linear time
  for (let i = 0; i < loopLength; i++) {
    // If one array ends, we add the remainder of the other array to the merged array and return the merged array
    if (arr1Idx > arr1.length - 1) {
      const remainingArray = arr2.slice(arr2Idx);
      return mergedArr.concat(remainingArray);
    }

    if (arr2Idx > arr2.length - 1) {
      const remainingArray = arr1.slice(arr1Idx);
      return mergedArr.concat(remainingArray);
    }

    const currentArr1Elem = arr1[arr1Idx];
    const currentArr2Elem = arr2[arr2Idx];

    // Find the smaller of the two current array elements
    const minNum = Math.min(currentArr1Elem, currentArr2Elem);

    // Add the smaller number to the merged array
    mergedArr.push(minNum);

    // Whichever number was smaller, we add one to that array's index each iteration. If the numbers are the same, we just add one to the first array's index.
    currentArr1Elem <= currentArr2Elem ? (arr1Idx += 1) : (arr2Idx += 1);
  }

  return mergedArr;
}

//* Test cases:
const nums1 = [1, 4, 7];
const nums2 = [11, 15, 22];
// output = 9

const nums3 = [-24, -6, -5];
const nums4 = [2, 14, 68];
// output = -1.5

const nums5 = [15, 42, 57];
const nums6 = [85, 106];
// output = 57

const nums7 = [1, 2, 5];
const nums8 = [8, 9];
// output = 5

const nums9 = [1, 3];
const nums10 = [2];
// output: 2

const nums11 = [1, 2];
const nums12 = [3, 4];
// output: 2.5

console.log(getMedianSortedArrs(nums1, nums2));
console.log(getMedianSortedArrs(nums3, nums4));
console.log(getMedianSortedArrs(nums5, nums6));
console.log(getMedianSortedArrs(nums7, nums8));
console.log(getMedianSortedArrs(nums9, nums10));
console.log(getMedianSortedArrs(nums11, nums12));
