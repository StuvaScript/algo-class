/*
Four different functions:
1. Create a function that, given a matrix, prints out each corner element of a matrix

2. Print out every element in each row of a matrix

3. Print out every element in each column of a matrix


4. If you finish the above, print out all edges, but do it in this order: 
Print the full row and col, which means each corner cell will get printed
multiple times.

top row (left to right)
right col (top to bottom)
bottom row (right to left)
left col (bottom to top)

Input: (string | number)[][], array of arrays with strings or numbers as values
Output: void (all console logs)

Examples:
[[a,b,c,d],[1,2,3,4],[@,#,$,%]]
[[Q,W,F],[7,8,9]]
[]
[[a]]
[[],[],[]]
[[1],[a],[$]]

Edge Cases:
Empty matrix, matrix where length of 0? Only return and no print

Matrix with only 1 row? 
1. You only print out the first and last column.
4. You only print the row.

Matrix with only 1 row and one column?
Just print that one inner element

Matrix with no columns?
Return and no print

Pseudocode:
Which functions can your Big O be faster than O(N * M)?

Create a reuseable function to check all edge cases. 
It will return false or certain keywords depending on what's needed.
Put edge case checker at the beginning of each function.

1.
O(1) - constant time
Get the matrix.length for row count and matrix[0].length for column count
Get these cells: 
matrix[0][0] // top left
matrix[0][matrix[0].length - 1] // top right
matrix[matrix.length - 1][0] // bottom left
matrix[matrix.length - 1][matrix[0].length - 1] // bottom right

2.
O(N * M) - quadratic time
Create an empty string variable.
Loop within a loop.
Add each matrix[i][i] element to the variable.
Print the variable.

3.
O(N * M) - quadratic time
Create an empty string variable for the total print
Create an x coordinate variable starting with 0.
Create an y coordinate variable starting with 0.
Get the matrix.length for row count and matrix[0].length for column count
Create a totalGridValues variable and it equals row length * column length

// TODO is this the best loop for this job?
Create a for loop that says i = 0; i < totalGridValues; i++
Conditional that checks if y = column length, 
then add 1 to x coordinate variable and y = 0.

Conditional if x = row.length, return which ends the loop.

Add matrix[x][y] to the total print variable.
Add 1 to y
Continue loop.

Outside of loop, print the total print variable.

4.


*/
