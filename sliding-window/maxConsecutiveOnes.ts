/*
*Problem:
Given a binary array called "nums" and an integer k, return the maximum number of consecutive 1's in the array if you can flip at most k amount of 0's.

This is a sliding variable window problem.

*Input = array of 1 | 0, k: number
*Output = number

*Example 1:
Input: nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2
Output: 6
Explanation: [1,1,1,0,0,1,1,1,1,1,1]
Bolded numbers were flipped from 0 to 1. The longest subarray is underlined.

*Example 2:
Input: nums = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], k = 3
Output: 10
Explanation: [0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1]
Bolded numbers were flipped from 0 to 1. The longest subarray is underlined.

*Edge Cases:
What to return if array is empty? Return 0
If k is the same size or bigger than the array length? Return array length
 
*Constraints:
1 <= nums.length <= 105
nums[i] is either 0 or 1.
0 <= k <= nums.length


*Psuedocode
Create a variable for our left pointer that equals 0
Create a zeroTally variable that is the running tally of all our zeros
Create a maxOnes variable that is the biggest running window size

Loop through the array.
Our loop index is our right pointer.

If our right pointer lands on a zero, add 1 to the zeroTally.

If our zeroTally is greater than k, jump into a while loop.
In this while loop, we will control our left pointer.
If the left pointer is on a zero, subtract 1 from the zeroTally.
When zeroTally is not greater than k, the while loop will stop.

At the end of every iteration for our outer loop, 
we add up our currend window size (right index - left index + 1),
then maxOnes equals the bigger out of maxOnes or our current window size.

After the outer loop is done, return maxOnes.
*/

// O(N) - linear time
function maxConsecutiveOnes(array: number[], k: number): number {
  if (array.length === 0) return 0;
  if (k >= array.length) return array.length;

  // This is our left pointer
  let left = 0;
  // This is the running tally of all our zeros.
  let zeroTally = 0;
  // This is the biggest tally of all our consecutive ones.
  let maxOnes = 0;

  // This loop's index is our right pointer
  for (let right = 0; right < array.length; right++) {
    // When we run into a zero, add it to our zero count
    // array[right] is our right pointer
    if (array[right] === 0) zeroTally++;

    // This stops our outer loop temporarily while we bring the zero count back to an acceptable range
    while (zeroTally > k) {
      // array[left] is our left pointer
      if (array[left] === 0) zeroTally--;

      // Move our left pointer up until our while loop condition is met
      left++;
    }

    // This gets updated on every outer loop iteration
    // (right - left + 1) is our current window size
    maxOnes = Math.max(maxOnes, right - left + 1);
  }
  return maxOnes;
}

// Output: 6
const nums1 = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0];
const k1 = 2;

// Output: 10
const nums2 = [0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1];
const k2 = 3;

// ``** Edge Cases **``
// Output: 0
const nums3: [] = [];
const k3 = 3;

// Output: array length
const nums4 = [1, 1, 1, 0, 0];
const k4 = 10;

// Output: 4
const nums5 = [1, 1, 0, 1, 0, 1, 1];
const k5 = 1;

// Output: 4
const nums6 = [1, 0, 1, 1];
const k6 = 1;

// Output: 5
const nums7 = [1, 1, 0, 1, 1];
const k7 = 1;

// Output: 6
const nums8 = [1, 1, 0, 1, 1, 1];
const k8 = 1;

// Output: 5
const nums9 = [1, 0, 1, 1, 1, 0, 1];
const k9 = 1;

// Output: 7
const nums10 = [1, 1, 0, 1, 1, 1, 1];
const k10 = 1;

// Output: 5
const nums11 = [1, 0, 1, 0, 1, 1, 1, 0, 1];
const k11 = 1;

// Output: 5
const nums12 = [1, 1, 1, 1, 0];
const k12 = 1;

// Output: 4
const nums13 = [1, 1, 1, 1];
const k13 = 1;

// Output: 4
const nums14 = [1, 1, 0, 1];
const k14 = 2;

// Output: 5
const nums15 = [0, 1, 1, 1, 1];
const k15 = 3;

// Output: 6
const nums16 = [1, 0, 1, 1, 0, 1];
const k16 = 3;

console.log(maxConsecutiveOnes(nums1, k1));
console.log(maxConsecutiveOnes(nums2, k2));
console.log(maxConsecutiveOnes(nums3, k3));
console.log(maxConsecutiveOnes(nums4, k4));
console.log(maxConsecutiveOnes(nums5, k5));
console.log(maxConsecutiveOnes(nums6, k6));
console.log(maxConsecutiveOnes(nums7, k7));
console.log(maxConsecutiveOnes(nums8, k8));
console.log(maxConsecutiveOnes(nums9, k9));
console.log(maxConsecutiveOnes(nums10, k10));
console.log(maxConsecutiveOnes(nums11, k11));
console.log(maxConsecutiveOnes(nums12, k12));
console.log(maxConsecutiveOnes(nums13, k13));
console.log(maxConsecutiveOnes(nums14, k14));
console.log(maxConsecutiveOnes(nums15, k15));
console.log(maxConsecutiveOnes(nums16, k16));
