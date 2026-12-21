/*
Given a width and two characters, write a function in javascript that will print out the first character width times on the first line and the second character 0 times. the next line will print out the first character (width - 1) times and the second 1 time. The next line the first character will appear (width - 2) times and the second character will appear 2 times. This pattern will continue until the last line where the first character is printed 0 times and the second character appears width times. for example:

a function called with (5, 'x','o') will give:   

\ xxxxx
\ xxxxo
\ xxxoo
\ xxooo
\ xoooo
\ ooooo

Hint: this will use nested loops
Hint: if you put the character “\n” in a string, that will print a new line. So “a\nb” will print “a
												                                                  b”

Examples: (3, "x", "o")
\ xxx
\ xxo
\ xoo
\ ooo

Input: number, string, string
Output: string

Edge Cases:
If number is 0, return "Number is 0"

Brute Force:
Print out the first string character for number amount of times.
Each iteration after, subtract 1 amount of the 1st string character and add 1 to the 2nd string character

Pseudocode:
Create a for loop.
This will loop as long as the iteration is less than or equal to the number. This creates the rows.

Create an inner loop.
This will loop as long as it is less than or equal to the number also. This creates the cells in each column.

We check if the if the iterator is equal to the number. If true, print "\n" for a new line, then continue.

To print our string characters, we need to check if number - outer loop iterator is greater than or equal to inner iterator.
If true, print 2nd string character. Else print 1st string character.
\ xxx
3-0=3
3>=0 false
3>=1 false
3>=2 false
\n

\ xxo
3-1=2
2>=0 false
2>=1 false
2>=2 trus
\n

\ xoo
\ ooo

*/

// O(N * M) - Quadratic time
function createMatrix(numOfCols: number, char1: string, char2: string): void {
  // Edge Cases:
  // If number is 0, return "Number is 0"
  if (numOfCols === 0) {
    console.log("Number is 0");
    return;
  }

  let matrix = "";

  // Create a for loop.
  // This will loop as long as the iteration is less than or equal to the number. This creates the rows.
  for (let row = 0; row <= numOfCols; row++) {
    // Create an inner loop.
    // This will loop as long as it is less than or equal to the number also. This creates the cells in each column.
    for (let col = 0; col <= numOfCols; col++) {
      // We check if the if the iterator is equal to the number. If true, print "\n" for a new line, then continue.
      if (col === numOfCols) {
        matrix += "\n";
        continue;
      }
      //   To print our string characters, we need to check if number - outer loop iterator is greater than inner iterator.
      // If true, print 1st string character. Else print 2nd string character.
      const diff = numOfCols - row;
      matrix += diff > col ? char1 : char2;
    }
  }

  console.log(matrix);
}

createMatrix(5, "x", "o");
createMatrix(3, "x", "o");
createMatrix(2, "x", "o");
createMatrix(1, "x", "o");
createMatrix(0, "x", "o");
