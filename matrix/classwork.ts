// Print should look like: "Row 0: a, b, c, Row 1: 1, 2, 3, Row 2: $, #, %, &,"

// O(N * M) - Quadratic time
function printMatrixValues(matrix: (string | number)[][]): void {
  if (!matrix.length) return;

  let printedString = "";

  for (let row = 0; row < matrix.length; row++) {
    printedString += `Row ${row}: `;

    for (let column = 0; column < matrix[row].length; column++) {
      const cell = matrix[row][column];
      printedString += `${cell}, `;
    }
  }
  console.log(printedString);
}

const matrix1 = [
  ["a", "b", "c", "d"],
  [1, 2, 3, 4],
  ["$", "#", "%", "&"],
];

printMatrixValues(matrix1);
