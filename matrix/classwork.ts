// TODO: Print should look like: "Row 0: a, b, c, Row 1: 1, 2, 3, Row 2: $, #, %, &"

// O(N^2) - Quadratic time
function iterateMatrix(matrix: (string | number)[][]) {
  for (let row = 0; row < matrix.length; row++) {
    for (let column = 0; column < matrix[row].length; column++) {
      const cell = matrix[row][column];
      console.log(cell);
    }
  }
}

const matrix1 = [
  ["a", "b", "c", "d"],
  [1, 2, 3, 4],
  ["$", "#", "%", "&"],
];

iterateMatrix(matrix1);
