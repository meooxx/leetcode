class NumMatrix {
	dp: number[][]
	constructor(matrix: number[][]) {
		this.dp = Array.from({
			length: matrix.length + 1
		}, () => Array(matrix[0].length + 1).fill(0))
		for (let row = 0; row < matrix.length; row++) {
			for (let col = 0; col < matrix[0].length; col++) {
				const dp = this.dp
				this.dp[row + 1][col + 1] = dp[row + 1][col] + dp[row][col + 1] + matrix[row][col] - dp[row][col]
			}
		}
	}

	sumRegion(row1: number, col1: number, row2: number, col2: number): number {
		return this.dp[row2 + 1][col2 + 1] - this.dp[row2 + 1][col1] - this.dp[row1][col2 + 1] + this.dp[row1][col1]
	}
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * var obj = new NumMatrix(matrix)
 * var param_1 = obj.sumRegion(row1,col1,row2,col2)
 */