function nthUglyNumber(n: number): number {
	const dp = Array(n + 1)
	dp[0] = 1
	let idx0 = 0
	let idx1 = 0
	let idx2 = 0

	for (let i = 1; i < n; i++) {
		const minV = Math.min(dp[idx0] * 2, dp[idx1] * 3, dp[idx2] * 5)
		dp[i] = minV
		if (minV == dp[idx0] * 2) idx0++
		if (minV == dp[idx1] * 3) idx1++
		if (minV == dp[idx2] * 5) idx2++
	}
	return dp[n - 1]

};