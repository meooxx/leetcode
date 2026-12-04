
// https://leetcode.com/problems/maximal-square/solutions/600149/python-thinking-process-diagrams-dp-appr-5i49/

/**
 *   1   1   1
 *   1  [2]  2     1 three previous 1 forms a larger rectangle of 2
 *   1  2   [3]    2 any 0 destroy a rectangle
 *                 3 just check (row-1, col), (row, col-1), (row-1, col-1)
 *   0 1
 *   1 1     
 * 
 */
function maximalSquare(matrix: string[][]): number {
	const dp = Array.from({
		length: matrix.length + 1
	}, () => Array(matrix[0].length + 1).fill(0))
	let maxRectangle = 0
	for (let row = 0; row < matrix.length; row++) {
		for (let col = 0; col < matrix[0].length; col++) {
			if (matrix[row][col] === '1') {
				dp[row + 1][col + 1] = Math.min(dp[row][col], dp[row][col + 1], dp[row + 1][col]) + 1
				maxRectangle = Math.max(dp[row + 1][col + 1], maxRectangle)
			}
		}
	}

	return maxRectangle * maxRectangle


};