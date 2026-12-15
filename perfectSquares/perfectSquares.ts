// n = 1+1+1, ... n 's' forms a n
// iterate from 2^2, 3^2, to get narrow down
//  nums of squares
// e.g  9 can be formed of  nine '1'
//      or                  3(two '4' and one '1')
//      or                  one '9'

//                         min(9, 3, 1) 
function numSquares(n: number): number {
	const squares = Array(n + 1)

	for (let i = 0; i <= n; i++) {
		squares[i] = i
	}
	//  0 1    2   3         4         5       6         9
	//  0 1  1+1  1 + 1+1   3(1+1+1)                     9
	//                        1       2(4+1)  3(4+d[2]) 3(4+dp[5])
	//                                                  1(9+0)
	//                                                 min(1, 5+dp[4])
	for (let i = 2; i * i <= n; i++) {
		const pow2 = i * i
		for (let j = pow2; j <= n; j++) {
			squares[j] = Math.min(squares[j - pow2] + 1, squares[j])
		}
	}

	return squares[n]

}