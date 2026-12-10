// for top right search the target
// 1 [4]
// 2 5

// if target > cur, it is in the next row
// if target < cur, it is at  the left of cur element


function searchMatrix(matrix: number[][], target: number): boolean {
	let row = 0
	let col = matrix[0].length - 1
	while (row < matrix.length && col >= 0) {
		if (matrix[row][col] === target) return true
		else if (matrix[row][col] < target) row++
		else if (matrix[row][col] > target) col--

	}
	return false
};