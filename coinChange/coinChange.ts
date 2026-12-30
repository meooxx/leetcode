function coinChange(coins: number[], amount: number): number {
	coins.sort((a, b) => a - b)
	// if (amount == 0) return 0
	const dp = Array(amount + 1).fill(Infinity)
	dp[0] = 0
	for (let i = 1; i <= amount; i++) {
		for (const c of coins) {
			if (i - c < 0) break
			dp[i] = Math.min(1 + dp[i - c], dp[i])
		}
	}
	return dp[amount] == Infinity ? -1 : dp[amount]

};