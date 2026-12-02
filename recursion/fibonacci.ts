/*
The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1. That is,

F(0) = 0, F(1) = 1
F(n) = F(n - 1) + F(n - 2), for n > 1.

*Problem
Given n, calculate F(n).

*Input: number
*Output: number
 
* Example 1:
Input: n = 2
Output: 1
Explanation: F(2) = F(1) + F(0) = 1 + 0 = 1.

*Example 2:
Input: n = 3
Output: 2
Explanation: F(3) = F(2) + F(1) = 1 + 1 = 2.

*Example 3:
Input: n = 4
Output: 3
Explanation: F(4) = F(3) + F(2) = 2 + 1 = 3.
 
*Constraints:
0 <= n <= 30

*Edge Cases
none

*Brute Force
Start at zero and move up,
0 and 1 get added together,
Take that total and add to the next higher number,
Keep repeating until you add n to the last number total.

*Pseudocode
Create two base cases where:
If n equals 0, return 0
And if n equals 1, return 1.

Then create the recursion where the arguments get us closer to the base cases.
return fib(n - 1) + fib(n - 2)
*/

// O(2^N) - exponential time
function fib(n: number): number {
  // Create two base cases
  if (n === 0) return 0;
  if (n === 1) return 1;

  // Create the recursion where the arguments get us closer to the base cases.
  return fib(n - 1) + fib(n - 2);
}

console.log(fib(2));
console.log(fib(3));
console.log(fib(4));
console.log(fib(5));
