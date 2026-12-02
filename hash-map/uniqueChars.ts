//* ``** Unique Characters **``
/*
*Problem:
Implement an algorithm to determine if a string has all unique characters.

*Clarifying Questions:
Input? string
Output? boolean

Are upper and lower case treated as separate characters? Treat upper and lower cases as the same value. Ex "A" === "a"

*Edge Cases:
How should I deal with whitespace? They don't count towards being a character. Skip over them.
What to return with an empty string? --> true because there are no duplicate characters
String of length 1? Automatically unique --> true 

*Examples:
"arstarst" --> false
"We run fast" --> true
"     " --> true
"Aa" --> false
"1" --> true

*Brute Force
Loop through the string
Keep each letter in memory
Check to see if each letter already exists in memory

*Optimize
If string is empty return true
If string length is 1 return true

*Pseudocode
Check if string length is 1, return true.
Check if string.trim() equals an empty string, return true. O(n)

Declare a hashMap variable as an empty object.

Loop through string, O(n)

if current character is whitespace, skip over it.

lowercase current character. 

Check if current character is a property in the hashMap.
    If it is, return false.
    If it is not, add the current character and assign it the value of 1. (The value is arbitrary).

If you made it fully out of the loop, return true.
*/

// O(n) - linear time
function hasAllUniqueChars(str: string): boolean {
  // Check if string length is 1, return true.
  if (str.length === 1) return true;

  //   Check if string.trim() equals an empty string, return true. O(n)
  if (str.trim() === "") return true;

  // Declare a hashMap variable as an empty object. (The value is arbitrary)
  const hashMap: Record<string, number> = {};

  // Loop through string, O(n)
  for (const char of str) {
    // if current character is whitespace, skip over it.
    if (char === " ") continue;

    // lowercase current character.
    const lowerChar = char.toLowerCase();

    // Check if current character is a property in the hashMap.
    if (hashMap[lowerChar]) {
      // If it is, return false.
      return false;
    } else {
      // If it is not, add the current character and assign it the value of 1. (The value is arbitrary).
      hashMap[lowerChar] = 1;
    }
  }

  // If you made it fully out of the loop, return true.
  return true;
}

const ex1 = "arstarst"; // --> false
const ex2 = "We run fast"; // --> true
const ex3 = "     "; // --> true
const ex4 = "Aa"; // --> false
const ex5 = "1"; // --> true

// console.log(hasAllUniqueChars(ex1));
// console.log(hasAllUniqueChars(ex2));
// console.log(hasAllUniqueChars(ex3));
// console.log(hasAllUniqueChars(ex4));
// console.log(hasAllUniqueChars(ex5));

//* ``** Unique Elements **``
/*
*Problem:
Determine if a string has no duplicate characters by first sorting the array and then checking if there are duplicates.

The example given is this:  ["a","b","b","c","d","e","e"]

I'm assuming the problem is supposed to read as:
Determine if "an array" has no duplicate "elements" by first sorting the array and then checking if there are duplicates.

*Clarifying Questions:
Input? Array of strings
Output? boolean

How do I handle upper and lower case letters? They are treated as the same character.
How do I sort the elements if they aren't letters? They will always be letters.
How do I handle empty string elements? There won't be any.

*Edge Cases:
What do I return if it's an empty array? True because there are no duplicates
What do I return if the array length is 1? True because there are no duplicates
These can be combined to anything less than a length of 2.

*Examples:
[""] --> true
["a"] --> true
["a", "b", "G", "t", "B"] --> false
["F", "l", "i", "O"] --> true

*Brute Force:
Sort the array

Loop through the array

Check to see if the current element lowercased is the same as the next element lowercased 
    If so, return false

If we make it all the way through the array, return true

*Optimize:
If the array length is less than 2, return true

*Pseudocode:
If the array length is less than 2, return true

Sort the array

Loop through the array

Check to see if the current element lowercased is the same as the next element lowercased 
    If so, return false

If we make it all the way through the array, return true
*/

// O(NlogN)
function hasAllUniqueElements(array: string[]): boolean {
  // If the array length is less than 2, return true because there are no duplicates
  if (array.length < 2) return true;

  // Loop through the array and lowercase all elements so that our sorting function will put all the letters in the correct positions.
  const lowercaseArray = array.map((el) => el.toLowerCase()); // O(n)

  // Sort the lowercase array
  const sortedArr = lowercaseArray.sort(); // this is O(NlogN)

  // Loop through the sorted array, O(n)
  for (let i = 0; i < sortedArr.length; i++) {
    const currElem = sortedArr[i];
    const nextElem = sortedArr[i + 1];

    // If we are on the last element in the array, we can go ahead and break out of the loop since there is no next element to compare.
    if (nextElem === undefined) break;

    // Check to see if the current element is the same as the next element. If so, return false
    if (currElem === nextElem) return false;
  }

  // If we make it all the way through the array, return true
  return true;
}

const array1 = [""]; // --> true
const array2 = ["a"]; // --> true
const array3 = ["a", "b", "G", "t", "B"]; // --> false
const array4 = ["F", "l", "i", "O"]; // --> true

console.log(hasAllUniqueElements(array1));
console.log(hasAllUniqueElements(array2));
console.log(hasAllUniqueElements(array3));
console.log(hasAllUniqueElements(array4));
