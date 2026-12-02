/**
 *
 * Example #4
 * Write a function that returns true if a string is a palindrome and false if it isn't,
 * using recursion. A palindrome reads the same forwards and backwards.
 * Ignore capitalization, spaces, and punctuation.
 *
 * For example:
 *   isPalindrome('racecar')                        → true
 *   isPalindrome('hello')                          → false
 *   isPalindrome('A man, a plan, a canal: Panama') → true
 *
 * NEW IDEA: the wrapper + helper function pattern
 *   This problem uses TWO functions:
 *
 *   1. isPalindrome(str) is the WRAPPER (the "public" function).
 *      - It's what users call. They only pass in a string, nothing extra.
 *      - It does any one-time setup (like cleaning up the string), so that
 *        work doesn't repeat on every recursive call.
 *      - Then it starts the recursion by calling the helper.
 *
 *   2. isPalindromeHelper(str, start, end) is the HELPER (the recursive function).
 *      - It does the actual recursion.
 *      - It needs extra parameters (start and end) to keep track of which two
 *        characters it's comparing. Users shouldn't have to know about those,
 *        which is why the wrapper hides them.
 *
 *   Compare this to Examples #2 and #3, where we used default parameters
 *   (output = '', product = 1) to hide the extra state. A helper function
 *   is another way to do the same thing, and it's cleaner when you also
 *   need one-time setup before the recursion starts.
 *
 * HINT: Think of two pointers, one at the start of the string and one at the end.
 *   Compare the two characters, then move both pointers toward the middle.
 *
 */

function isPalindrome(str: string): boolean {
  // Edge case
  if (str === "") return false;

  // STEP 1: Normalize the string.
  //   - Make it all lowercase
  //   - Remove anything that isn't a letter or number (spaces, commas, colons, etc.)
  //   Hint: look up .toLowerCase() and .replace() with a regular expression
  const normalized = str.replace(/[^a-z]/gi, "").toLowerCase();

  // STEP 2: Start the recursion.
  //   - Call isPalindromeHelper and return its result
  //   - What should start and end be for the very first call?
  return isPalindromeHelper(normalized, 0, normalized.length - 1);
}

function isPalindromeHelper(str: string, start: number, end: number): boolean {
  // BASE CASE #1: When should we stop and return true?
  //   Think: what happens when start and end meet in the middle, or pass each other?
  if (start > end) return true;

  // BASE CASE #2: When should we stop and return false?
  //   Think: what does it mean if the characters at start and end don't match?
  if (str[start] !== str[end]) return false;

  // RECURSIVE CASE: The two characters matched, so check the next pair.
  //   - How should start change? How should end change?
  //   - Don't forget to RETURN the recursive call!
  return isPalindromeHelper(str, start + 1, end - 1);
}

console.log(isPalindrome("racecar")); // -> true
console.log(isPalindrome("hello")); // -> false
console.log(isPalindrome("A man, a plan, a canal: Panama")); // -> true
console.log(isPalindrome("a")); // -> true
console.log(isPalindrome("")); // -> false
