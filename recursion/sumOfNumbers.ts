/*
Problem:
Given an array of numbers, use recursion to find the sum of the numbers.

...if you want to do it all in one function (this mutates the array, and uses more memory since a new array is made on every call, but is also valid)

Input: number[] (array of numbers)
Output: number

Edge Cases:
Empty array: results in 0

Example 1:
[1,2,3,4] --> 10

Example 2:
[] --> 0

Example 3:/*
Problem:
Given an array of numbers, use recursion to find the sum of the numbers.

...if you want to do it all in one function (this mutates the array, and uses more memory since a new array is made on every call, but is also valid)

Input: number[] (array of numbers)
Output: number

Edge Cases:
Empty array: results in 0

Example 1:
[1,2,3,4] --> 10

Example 2:
[] --> 0

Example 3:
[10,2,13,54] --> 79

Example 4:
[1,2,3,4,5] --> 15

Brute Force:
Go thru each number and add them together.

Pseudocode:
We create a wrapper function
We check to see if array length is zero. If so return 0 (zero)

We declare an index equalling the length of the array minus one.

We create our recursive function.
The parameters are the index and the array.

Base case is if the index equals zero, we return the number at array index zero.

We return the number at the current array index plus our recursive function with the arguments of index minus one and the array 

*/
// O(N) - linear time
function sumNumWrapper(arr: number[]): number {
  // We check to see if array length is zero. If so return 0 (zero)
  if (arr.length === 0) return 0;

  // We declare an index equalling the length of the array minus one.
  const idx = arr.length - 1;

  return sumNumRecursion(idx, arr);
}

function sumNumRecursion(index: number, array: number[]): number {
  // Base case is if the index equals zero, we return the number at array index zero.
  if (index === 0) return array[index];

  // We return the number at the current array index plus our recursive function with the arguments of index minus one and the array
  return array[index] + sumNumRecursion(index - 1, array);
}

console.log(sumNumWrapper([1, 2, 3, 4])); // --> 10
console.log(sumNumWrapper([])); // --> 0
console.log(sumNumWrapper([10, 2, 13, 54])); // --> 79
console.log(sumNumWrapper([1, 2, 3, 4, 5])); // --> 15
