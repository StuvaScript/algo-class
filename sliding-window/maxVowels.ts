/*
*Problem:
Given a string s and an integer k, return the maximum number of vowel letters in any substring of s with length k.

Vowel letters in English are 'a', 'e', 'i', 'o', and 'u'.

*Example 1:

*Input: s1 = "abciiidef", k = 3
*Output: 3
Explanation: The substring "iii" contains 3 vowel letters.

*Example 2:

*Input: s2 = "aeiou", k = 2
*Output: 2
Explanation: Any substring of length 2 contains 2 vowels.

*Example 3:

*Input: s3 = "leetcode", k = 3
*Output: 2
Explanation: "lee", "eet" and "ode" contain 2 vowels.

*Constraints:

1 <= s.length <= 105
s consists of lowercase English letters.
1 <= k <= s.length

*Steps:
Initialize: Set window of size k at start of array
Calculate: Compute result for initial window
Slide: Move window one position right
    - Remove leftmost element
    - Add new rightmost element
Update: Recalculate result incrementally
Repeat: Continue until end of array

*Edge Cases
If the number of vowels in the substring reach the value of k, return k

*Brute Force
Loop through the string
look at the values of the first three letters,
count the vowels,
save the number of vowels in a variable,
move up one position,
count the vowels,
compare this number of vowels to the number of vowels saved in the variable,
  If there are more this time, save this number of vowels.
  If there are equal or less than what the variable says, then just continue.
Repeat until you've reached the last three letters.
Return the maximum number of vowel letters found in the substring

*Rachel's Psuedocode:
Initialize variables
start, end, currVowelCount, maxVowelCount
loop through k elements (first window) and update variables
loop through rest of the array
Add the new character entering the window (at index i)
Remove the character that just left the window (at index i - k)
maxVowelCount = max(currVowelCount, maxVowelCount)
optional optimization: if currVowelCount === k, return k
After checking all windows, return the maximum vowels found
*/

// O(N)
function maxVowels(str: string, windowSize: number) {
  // Initialize variables
  const VOWELS = new Set(["a", "e", "i", "o", "u"]);
  let currVowelCount = 0;
  let maxVowelCount = 0;

  // loop through windowSize elements (first window) and update variables
  // O(N) - linear time
  for (let i = 0; i < windowSize; i++) {
    const currentLetter = str[i];

    // If currentLetter  is a vowel, add 1 to our currVowelCount and maxVowelCount
    if (VOWELS.has(currentLetter)) {
      currVowelCount++;
      maxVowelCount++;
    }
  }
  // loop through rest of the array
  // O(N) - linear time
  for (let i = 0; i < str.length; i++) {
    // Letter getting dropped from the window
    const droppedLetter = str[i];
    // Index of the end of the window
    const lastWindowIndex = i + windowSize;
    // Letter getting added to the window
    const newLetter = str[lastWindowIndex];

    // Add the new character entering the window if it's a vowel
    if (VOWELS.has(newLetter)) currVowelCount++;

    // Remove the character that just left the window if it's a vowel
    if (VOWELS.has(droppedLetter)) currVowelCount--;

    // Update the maxVowelCount
    if (currVowelCount > maxVowelCount) maxVowelCount = currVowelCount;

    // optional optimization: if currVowelCount === windowSize, break out of loop
    if (currVowelCount === windowSize) break;

    // This is our last run. Break out of loop here
    if (lastWindowIndex === str.length - 1) break;
  }

  // After checking all windows, return the maximum vowels found
  return maxVowelCount;
}

console.log(maxVowels("abciiidef", 3));
console.log(maxVowels("aeiou", 2));
console.log(maxVowels("leetcode", 3));

/*
*AI Corrected Version

function maxVowels(str: string, k: number) {
  const VOWELS = new Set(["a", "e", "i", "o", "u"]);
  let currVowelCount = 0;

  for (let i = 0; i < k; i++) {
    if (VOWELS.has(str[i])) {
      currVowelCount++;
    }
  }

  let maxVowelCount = currVowelCount;

  for (let i = k; i < str.length; i++) {
    if (VOWELS.has(str[i - k])) {
      currVowelCount--;
    }
    if (VOWELS.has(str[i])) {
      currVowelCount++;
    }
    maxVowelCount = Math.max(maxVowelCount, currVowelCount);

    if (maxVowelCount === k) return k;
  }

  return maxVowelCount;
}
*/
