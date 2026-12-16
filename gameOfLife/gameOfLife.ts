/**
 Do not return anything, modify board in-place instead.
 */

// 1 count == 3, val of cell +=2 (0+2 or 1+2)
// count == 2, check the original val
//       if pre is one, +=2
// other case stay unchange
// 2  finally each [row, col] >>=1 
//    1 ->0, 2 -> 1, 3 ->1
//    beautiful part:
//    check the value using &, 0 and 2 & 1 == 0, 
//    while 1 and 3 & 1 == 1, eventhough they all were changed 

function gameOfLife(board: number[][]): void {
	const m = board.length
	const n = board[0].length
	const getCount = (r: number, c: number): number => {
		let count = 0
		const dirs = [[1, 1], [1, 0], [1, -1], [0, -1], [0, 1], [-1, -1], [-1, 0], [-1, 1]];
		for (const dir of dirs) {
			const nextR = r + dir[0]
			const nextC = c + dir[1]
			if (nextR >= m || nextR < 0) continue
			if (nextC >= n || nextC < 0) continue

			count += (board[nextR][nextC] & 1)
		}
		return count
	}
	for (let row = 0; row < board.length; row++) {
		for (let col = 0; col < board[0].length; col++) {
			const count = getCount(row, col)
			// 0 1 0
			// 2 2 3 
			// 1 3 3
			if (count == 3) board[row][col] += 2
			else if (count == 2) {
				if (board[row][col] % 2 == 1) {
					board[row][col] += 2
				}
			}
		}
	}
	for (let row = 0; row < m; row++) {
		for (let col = 0; col < n; col++) {
			board[row][col] >>= 1
		}
	};
};