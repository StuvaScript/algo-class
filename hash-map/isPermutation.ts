/*
*Problem:
Given two strings, determine if one is a permutation (rearrangement of letters) of the other

*Input: 
str1: string, str2: string (2 strings)
*Output: 
boolean

*Clarifying questions:
Does capitalization matter? No. Need to lowercase all
Do spaces matter? No. Need to ignore all spaces

*Examples:
Example 1:
Input: str1 = "apple", str2 = "pleap"
Output: true

Example 2:
Input: str1 = "sandman", str2 = "bandmap"
Output: false

*Edge cases:
Two empty strings --> true
If the two strings' lengths are different --> false
If the two strings are completely identical --> true
"  ", "      " --> true

*Brute force:
Go through all the letters of the first string,
Lowercase everything and remove all empty spaces.
Keep a tally of all of them.
Go through all the letters of the second string and tally them.
See if all letters and their tallies match.
Return true if so. Return false if not.

*Optimize:

*Pseudocode:
Clean the strings. Get them free of empty space and lowercase it all. O(N)

Check to see if the strings are identical
Check to see if length is the same.

Loop through and create a hashmap of str1 where the tallies of each letter are the values. O(N)

Loop through str2. O(N)
Check if letter exists in hashMap, return false if not.
If it exists, decrement 1 from the tally value.
If tally value is less than 0, return false

At the end of the str2 loop, if you made it this far then return true.


isPermutation() will be function name

*/

// O(N)
function isPermutation(str1: string, str2: string): boolean {
  // Removing empty spaces and lowercasing all letters
  const cleanStr1 = cleanString(str1);
  const cleanStr2 = cleanString(str2);

  //   Check to see if the strings are identical
  if (cleanStr1 === cleanStr2) return true;

  //   Check to see if length is not the same.
  if (cleanStr1.length !== cleanStr2.length) return false;

  let hashMap: Record<string, number> = {};

  // Loop through and create a hashmap of str1 where the tallies of each letter are the values. O(N)
  for (const letter of str1) {
    // If letter does not exist in the hashMap, add it and give it 1 tally
    if (!hashMap[letter]) {
      hashMap[letter] = 1;
      // If it does exist, just add one to it's tally
    } else {
      hashMap[letter] += 1;
    }
  }

  //   Loop through str2. O(N)
  for (const letter of str2) {
    // Check if letter exists in hashMap, return false if not.
    if (!hashMap[letter]) return false;
    // If it exists, decrement 1 from the tally value.
    hashMap[letter] -= 1;
    // If tally value is less than 0, return false
    if (hashMap[letter] < 0) return false;
  }

  // At the end of the str2 loop, if you made it this far then return true.
  return true;
}

// Clean the strings. Get them free of empty space and lowercase it all. O(N)
function cleanString(str: string): string {
  let cleanedString = "";

  // Loop over each letter
  for (let i = 0; i < str.length; i++) {
    const currLetter = str[i];

    // We don't add empty space to the final string
    if (currLetter === " ") continue;

    // We lowercase all letters
    cleanedString += currLetter.toLowerCase();
  }

  return cleanedString;
}

const exStr1 = "apple";
const exStr2 = "pleap";
// Output: true

const exStr3 = "sandman";
const exStr4 = "bandmap";
// Output: false

const exStr5 = "";
const exStr6 = "";
// Two empty string s --> true

const exStr7 = "bandmap";
const exStr8 = "bandmapsaw";
// If the two strings' lengths are different --> false

const exStr9 = "bandmap";
const exStr10 = "bandmap";
// If the two strings are completely identical --> true

const exStr11 = "  ";
const exStr12 = "      ";
// "  ", "      " --> true

// console.log(isPermutation(exStr1, exStr2));
// console.log(isPermutation(exStr3, exStr4));
// console.log(isPermutation(exStr5, exStr6));
// console.log(isPermutation(exStr7, exStr8));
// console.log(isPermutation(exStr9, exStr10));
// console.log(isPermutation(exStr11, exStr12));

/*
*Problem:
Given an array of strings, group the permutations together. You can return the answer in any order.
 
*Input:
Array of strings

*Output:
Array of arrays containing the related string permutations

*Clarifying Questions:
Are letter casings and spaces handled the same way as the previous problem? Yes. Capitalization doesn't matter (A === a) and spaces get ignored.

*Example 1:
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
Explanation:
There is no string in strs that can be rearranged to form "bat".
The strings "nat" and "tan" are permutations as they can be rearranged to form each other.
The strings "ate", "eat", and "tea" are permutations as they can be rearranged to form each other.

*Example 2:
Input: strs2 = ["  ", ""]
Output: []

*Example 3:
Input: strs3 = ["lab", "bal", "jump", "see", "ees"]
Output: [["jump"], ["lab", "bal"], ["see", "ees"]]

*Edge Cases:
Two elements containing empty strings --> Empty string elements get ignored completely
If two elements have different lengths --> false, not grouped
If two elements are identical --> true to group them

*Brute Force:
Loop through the array,
Look at first element.
Loop through array starting at next element,
Look at next element.

Loop through each letter in the second element and see if they are in the first element.
Would need to keep a tally of the number of times a letter appears and subtract 1 from the tally every time a letter from the second element appeared.
If the tally goes below zero, it's false. Not a match.

*Optimize:
?

*Psuedocode:
--------------------------------------------
Create a hashMap variable of an empty object to store a numerical conversion for all characters
Create a grouped hashMap variable that holds each array's element's total numerical value as a property and the value of that property is an array containing the elements that add up to that value.
Create a variable that starts at 1 and increases for each character. This will be the exponential increase per saved character.

We loop thru the array
Create a totalValue variable where we can add the values of converted characters as we loop through each character

Loop through each character in the element.
Lowercase all capital letters

Check to see if current character exists in the numerical conversion hashMap.
  If not, add the character as a property and it's value will be 10 to the power of the exponent variable
  Then increase the exponent variable by 1

Take the character conversion numerical value and add it to the totalValue variable. The ending total will be the property in the grouped hashMap

When we exit the characters loop, we take the element's length and the totalValue for all the element's characters and combine them so they form a unique code.
Check to see if that code exists as a property in the grouped hashMap
  If not, add it and make it's value an array containing the current element
  If so, add the current element to that property's array value

At the end of looping through all the elements, loop through our grouped hashMap and put all array values into one large array and return it.
*/

// O(N - L) - linear time
function groupPermutations(array: string[]) {
  // This is where we dynamically store characters and their converted numerical values
  const charConversionHashMap: Record<string, bigint> = {};
  // This is how much each character conversion value is raised exponentially
  let conversionExponential = 1;

  // This is where groups of elements are stored
  const groupedHashMap: Record<string, string[]> = {};

  // O(N) - linear time
  for (let element of array) {
    // Discard any empty elements
    if (element.trim() === "") continue;

    // This is the total value of converted characters
    let totalCharsValue = 0n;
    let elementLength = 0;

    // O(L) - linear time
    for (const character of element) {
      if (character === " ") continue;

      // Add to the element's length after removing whitespace
      elementLength++;

      // Convert capital letters to lowercase
      const lowercase = character.toLocaleLowerCase();

      // Check to see if current character exists in character conversion hashMap.
      // O(1) - constant time
      if (!charConversionHashMap[lowercase]) {
        // If not, add it and assign it a numerical number
        charConversionHashMap[lowercase] = 10n ** BigInt(conversionExponential);
        // Add 1 to the exponential number
        conversionExponential++;
      }

      // Add each converted characters' numerical value together and add to the totalCharsValue variable (ex:"10010010")
      totalCharsValue += charConversionHashMap[lowercase];
    }

    // Add the element length + "L" to the variable (ex: "3L")
    // codedProperty variable will now look something like "3L10010010"
    const codedProperty = `${elementLength}L${totalCharsValue}`;

    // Check to see if that string exists as a property on the hashMap
    if (!groupedHashMap[codedProperty]) {
      // If it doesn't, then create it and assign it an array with the element as a value
      groupedHashMap[codedProperty] = [element];
    } else {
      // If it does, take that property and add it's current value into an array and add the current element into it.
      groupedHashMap[codedProperty].push(element);
    }
  }

  // O(N) - linear time
  // Go through all properties and group their vaues into one array
  const groupedArray = Object.values(groupedHashMap);
  return groupedArray;
}

const arr1 = ["eat", "tea", "tan", "ate", "nat", "bat"];
const arr2 = ["Eat", "tea", "tan", "ate", "nat", "bat"];
const arr3 = ["Eat", "te a", "tan", "ate", "nat", "bat"];
const arr4 = ["", " "];
const arr5 = ["lab", "bal", "jump", "see", "ees"];
const arr6 = ["lab!", "!bal", "jump", "see", "ees"];
const arr7 = ["lab!", "!bal", "jump", "see", "ees", "123", "321"];

console.log(groupPermutations(arr1));
console.log(groupPermutations(arr2));
console.log(groupPermutations(arr3));
console.log(groupPermutations(arr4));
console.log(groupPermutations(arr5));
console.log(groupPermutations(arr6));
console.log(groupPermutations(arr7));

/*
*Claude notes on my solution:
Correctness bug: base-10 carries

Each character becomes a power of 10, so the key is really a list of letter counts written as digits. That only works while every count stays below 10. Once a letter appears 10 or more times, its digit carries into the next character's place, and two different strings can end up with the same key. Your length prefix catches some of these cases, but not all. I ran this:

  groupPermutations(["abc", "aaaaaaaaaac", "bbbbbbbbbbb"])
  → [["abc"], ["aaaaaaaaaac", "bbbbbbbbbbb"]]   ❌ wrongly grouped

Here a=10, b=100, c=1000. Ten a's plus one c gives 100 + 1000 = 1100, and eleven b's gives 11 × 100 = 1100. Both strings are 11 characters long, so the keys match.

Fix: build the key from the actual counts instead of adding up powers of 10. For example, count each character into a small map, then make a string from the sorted entries like "a10,c1". Or use a 26-slot array joined with #. This is still O(N · L), and collisions become impossible.

There's also a minor inconsistency: line 233 uses trim(), which strips tabs and newlines, but line 241 only skips " ". A string like "a\tb" would therefore keep its tab as a character in the key.
*/
