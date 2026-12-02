/*
*Problem
You are climbing a staircase. It takes n steps to reach the top.

Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?

*Input: number
*Output: number

*Example 1:
Input: n = 2
Output: 2
Explanation: There are two ways to climb to the top.
1. 1 step + 1 step
2. 2 steps

*Example 2:
Input: n = 3
Output: 3
Explanation: There are three ways to climb to the top.
1. 1 step + 1 step + 1 step
2. 1 step + 2 steps
3. 2 steps + 1 step

*Example 2:
Input: n = 5
Output: 8
Explanation: There are eight ways to climb to the top.
1. 1 step + 1 step + 1 step + 1 step + 1 step
2. 1 step + 1 step + 1 step + 2 steps
3. 1 step + 1 step + 2 steps + 1 step
4. 1 step + 2 steps + 1 step + 1 step
5. 2 steps + 1 step + 1 step + 1 step
6. 1 step + 2 steps + 2 steps
7. 2 steps + 1 step + 2 steps
8. 2 steps + 2 steps + 1 step

*Edge Case:
If the input is zero, return zero

*Constraints:
1 <= n <= 45

*Pseudocode:
Create a function that takes a number as an argument.
The base case is if the number is less than 2, return 1.
The recursive case is that we return the recursive function where num - 1 plus the recursive function where num - 2.
*/

// O(2^N) - exponential time
function howManySteps(num: number): number {
  // edge case
  if (num === 0) return 0;
  // base case
  if (num < 2) return 1;

  // recursive case
  return howManySteps(num - 1) + howManySteps(num - 2);
}

// This is the fibonacci sequence
console.log(howManySteps(2)); // --> 2
console.log(howManySteps(3)); // --> 3
console.log(howManySteps(5)); // --> 8
