// Given an array `jobSkills`which is an array of strings, and an array `userSkills`which is also an array of strings,  find how many duplicates exist between each of these arrays.
// For instance, given jobSkills `[“first”, “second”, “third”]` and userSkills `[ “second”, “fifteenth” ]`, your function should return 1 because “second” is a duplicate between both arrays.
// This function will be used to test up to thousands of arrays of user skills against one array of job skills.
// Please write or describe the brute force method to find duplicates between both arrays, and then give a more optimized solution by using a hashmap on the job skills. Brute force will be O(N²), Optimized will be O(N).

// Input: two arrays of strings
// Does: returns the number of duplicates that exist between each array

/*
Input:
jobSkills: string[]
userSkills: string[]

Output: number

Edge Cases:
Empty userSkills array --> return 0
Capitalization? Does not matter (check against all lowercase) :)
Spaces? 

Examples:
jobSkills1 = `[“first”, “second”, “third”]`
userSkills1 `[ “second”, “fifteenth” ]`
returns --> 1

jobSkills2 = `[“first”, “second”, “third”]`
userSkills2 `[]`
returns --> 0

jobSkills1 = `[“first”, “second”, “third”]`
userSkills1 `[ “Second”, “Third”, "First" ]`
returns --> 3

Brute Force:
Look at each userSkill and then look through each jobSkill to find if there's a match.
If there is a match keep a tally of it.
At the end of checking


*/

function getMatchScore(jobSkills: string[], userSkills: string[]): number {
  // your work here
}
