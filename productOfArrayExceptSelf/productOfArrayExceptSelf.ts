function productExceptSelf(nums: number[]): number[] {
	const dp = Array(nums.length)
	dp[0] = 1
	let pre = 1

	for (let i = 1; i < nums.length; i++) {
		dp[i] = nums[i - 1] * pre
		pre = dp[i]
	}
	pre = 1
	for (let i = nums.length - 2; i >= 0; i--) {
		pre = nums[i + 1] * pre
		dp[i] = dp[i] * pre

	}
	return dp
};