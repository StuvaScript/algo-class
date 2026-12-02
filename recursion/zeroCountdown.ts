/*
* Problem:
Write a recursive function that takes a number and prints all numbers counting down to zero.
Example:

* Input: number
* Output: void (printing results)

* Example
countDown(5);
Output: 5 4 3 2 1 0

* Brute Force:
Print each number as you iterate down

* Pseudocode
Create a wrapper function that takes a number as an argument.
We create a recursive function and console log it.
In the recursive function we have the number as a parameter and the base case is when the number reaches 0 (zero) return that number as a string.
The recursive case is to return a string with the current number as a string plus the recursive function and it's argument is the number minus one.
*/

// O(N) - linear time
function countToZeroWrapper(num: number): void {
  console.log(countToZeroRecursive(num));
}

function countToZeroRecursive(num: number): string {
  // Base case
  if (num === 0) return num.toString();

  // Recursive case
  return `${num.toString()} ${countToZeroRecursive(num - 1)}`;
}

countToZeroWrapper(5);
countToZeroWrapper(10);
