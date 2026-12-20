function lengthOfLIS(nums: number[]): number {
	const dp = Array(nums.length).fill(1)

	// 5  1   4      7   
	//               i
	//       j
	//   4< 7, so dp[i] = Math.max(dp[i], 1 + dp[j])
	// 																		1 represents increasing seq plus one '7'
	// e.g. when i points to 4, j at index of 1
	// dp[j] = 1...4 (from 1 to 4), increasing seq + one '4'
	// because nums[j] < nums[i] == 1 < 4, seq length + 1
	for (let i = 1; i < nums.length; i++) {
		for (let j = 0; j < i; j++) {
			if (nums[j] < nums[i]) {
				dp[i] = Math.max(dp[i], 1 + dp[j])
			}

		}
	}
	return Math.max(...dp)
};