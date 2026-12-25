function nthSuperUglyNumber(n: number, primes: number[]): number {
	// [2,3,5]
	// [0,0,0] idx point to dp, only use factors in dp
	// [1]  dp  
	// 2*dp[0], 3* dp[0], 5*dp[0]
	//
	// update idx => [1,0,0]
	// dp[1,0,0]
	// 2*dp[1], 3*dp[0] ....
	const dp: number[] = []

	dp[0] = 1
	const idx = Array(primes.length).fill(0)
	while (dp.length < n) {
		const minimum = Math.min(...primes.map((v, i) => {
			return v * dp[idx[i]]
		}))
		for (let i = 0; i < idx.length; i++) {
			if (primes[i] * dp[idx[i]] == minimum) {
				idx[i]++
			}
		}
		dp.push(minimum)
	}
	return dp[dp.length - 1]
};