// O(n) - linear time
function getMostFrequent(array: number[]): number {
  if (array.length === 0) return -1;
  if (array.length === 1) return array[0];

  let currentHighestTally: Record<string, number> | null = null;
  const hashMap: Record<string, number> = {};

  for (const element of array) {
    // If property doesn't exist, add it and give it the value of 1
    if (!hashMap[element]) {
      hashMap[element] = 1;
    } else {
      // Add 1 to the existing property's tally value
      hashMap[element] += 1;
    }

    // If this variable is null, assign it the first hashMap property and it's value
    if (currentHighestTally === null) {
      currentHighestTally = { [element]: hashMap[element] };
    } else {
      // Check to see if the current hashMap property's tally value is greater than the current overall highest tally.
      // If it is, replace the current overall highest tally with the current hashMap property and it's value
      if (hashMap[element] > currentHighestTally[element]) {
        currentHighestTally = { [element]: hashMap[element] };
      }
    }
  }

  if (currentHighestTally === null) return -1;

  const [value] = Object.values(currentHighestTally);

  return value;
}

const arrayHM1 = [3, 5, 8, 3, 6, 4, 6, 3]; // 3
const arrayHM2: number[] = []; // -1
const arrayHM3 = [5]; // 5

// console.log(getMostFrequent(arrayHM1));
// console.log(getMostFrequent(arrayHM2));
// console.log(getMostFrequent(arrayHM3));

// ``** Added Number Indices **``

/*
Find two numbers in an array that add up to a target value and return the two indices

``** Brute Force
Go one by one, starting with the first element, see if any of the other elements add up to the target.
Then move to the next number, and go one by one again.
Continus this way until you find the two numbers that add up to this target.

``** Optimized
Declare an empty object for a hashMap
Loop through array
Add current element as property and index as value to hashMap
Subtract target number from current element
Check to see if difference is a property in the hashMap
If not, move to next element in the loop
If yes, return an array with the current index and the index in the hashMap
*/

// linear time O(n)
// Find two numbers in an array that add up to a target value and return the two indices
function getAddedNumsIndices(array: number[], targetNum: number): number[] {
  // If array has less than two elements, there's nothing to add up
  if (array.length < 2) return [];

  const hashMap: Record<string, number> = {};

  for (let i = 0; i < array.length; i++) {
    const currElem = array[i];

    if (!hashMap[currElem]) {
      // Set currElem as a property in the hashMap with the current index as the value
      hashMap[currElem] = i;
    }

    // The first element in the array has nothing to compare to in the hashMap
    if (i === 0) continue;

    const diff = targetNum - currElem;

    const doesDiffExistInHashMap = hashMap[diff] && hashMap[diff] !== i;

    if (
      doesDiffExistInHashMap !== undefined &&
      doesDiffExistInHashMap !== false
    ) {
      return [hashMap[diff], i];
    }
  }

  return [];
}

const arrayHM4 = [30, 47, 18, 43, 95, 24]; // 48, [0,2]
const arrayHM5: number[] = []; // []
const arrayHM6 = [30]; //[]
const arrayHM7 = [40, 87, 28, 93, 15, 74]; // 114, [0,5]
const arrayHM8 = [5, 3, 19, 3, 70]; // 89, [2,4]
const arrayHM9 = [5, 3, 19, 3, 70, 3]; // 6, [1,3,5]
const arrayHM10 = [5, 3, 19, 7, 70]; // 6, []

// console.log(getAddedNumsIndices(arrayHM4, 48));
// console.log(getAddedNumsIndices(arrayHM5, 25));
// console.log(getAddedNumsIndices(arrayHM6, 30));
// console.log(getAddedNumsIndices(arrayHM7, 114));
// console.log(getAddedNumsIndices(arrayHM8, 89));
// console.log(getAddedNumsIndices(arrayHM9, 6));
// console.log(getAddedNumsIndices(arrayHM10, 6));

/*
``** Number of Letter Appearances **``

Given a string, write a function that counts the number of appearances of each letter in the string. The function should print out an object with each letter and its number of appearances, it does not return anything.

Questions:
- What do I print if the input is empty? = {}
- What about white spaces? Skip over them
- What about capitalizations? Include them
- What about punctuation or numbers? These won't exist in the inputted strings

Input: string
Output: void. Only console logging Record<letter as string, appearances as number>

Test Cases:
input1 = "hellohowareyou"
input2 = ""
input3 = "The red fox quickly jumps over the big brown dog"

Brute Force:
Look at each letter, and keep a tally of each appearance

Optimize:
?

Psuedocode:
If the input is an empty string, return an empty object
Create a hashMap
Loop through the input string
If the current element is an empty string, the loop won't run and it will just log the empty hashMap
Check to see if current element is a property in the hashMap
If not, add it and make it's value equal 1
If so, add 1 to it's current value
After the loop is over, console log the hashMap, no returning anything.
*/

// Linear time O(n)
function getLetterAppearances(input: string) {
  // Create hashMap
  const hashMap: Record<string, number> = {};

  for (let i = 0; i < input.length; i++) {
    const currElem = input[i];

    // Skip over appearances of white space
    if (currElem === " ") continue;

    // Check if current element does not exist in hashMap
    if (!hashMap[currElem]) {
      // If not, add it and make it's value equal 1
      hashMap[currElem] = 1;
    } else {
      // If so, add 1 to it's current value
      hashMap[currElem] += 1;
    }
  }

  console.log(hashMap);
}

const input1 = "hellohowareyou";
const input2 = "";
const input3 = "The red fox quickly jumps over the Big lazy brown dog";

getLetterAppearances(input1);
getLetterAppearances(input2);
getLetterAppearances(input3);
