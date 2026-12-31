
// topo sort
//       [9, 9  7]
//       [6, 8,  4]
//       [2, 1, 1]

// remove nodes with 0 edges each turn.
// from minimum values, meaning will 0 edges point to them
// 2, 1 -> 2 has 1 edges.  so does 6 and 4
// while 1 has 0 edges because it is mimimum 

// move forward dirctions that are larger than curr val
// remove(1[1,1]), then 2 has 0 edges. add(2)
// remove (1[1,2]), then 4 has 0 edges. add(4)
// remove(2), then 6 has 0 edges. add(6)
// ....so on
function longestIncreasingPath(matrix: number[][]): number {

	const rows = matrix.length
	const cols = matrix[0].length
	const indegree = Array.from({ length: rows }, () => Array(cols).fill(0))
	const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			for (const dir of dirs) {
				const newR = dir[0] + row
				const newC = dir[1] + col
				if (newR >= rows || newR < 0) continue
				if (newC >= cols || newC < 0) continue
				if (matrix[row][col] <= matrix[newR][newC]) continue
				// if there are matrix[row][col] > matrix[nextR][nextC]
				// there would an edges between them
				// [2] 1   indegree[2] == 1, while indegree[1] would be 0
				// we are trying to find node without any edges
				indegree[row][col]++
			}

		}
	}
	const stack: [number, number][] = []
	for (let i = 0; i < rows; i++) {
		for (let j = 0; j < cols; j++) {
			if (indegree[i][j] == 0) {
				stack.push([i, j])
			}
		}
	}
	let answer = 0
	let i = 0
	while (i < stack.length) {
		let size = stack.length
		answer++

		while (i < size) {
			const [r, c] = stack[i++]
			for (const dir of dirs) {
				const newR = r + dir[0]
				const newC = c + dir[1]
				if (newR < 0 || newR >= rows) continue
				if (newC < 0 || newC >= cols) continue

				if (matrix[newR][newC] <= matrix[r][c]) continue
				// remove edges between them
				if (--indegree[newR][newC] == 0) {
					stack.push([newR, newC])
				}
			}
		}
	}
	return answer
};