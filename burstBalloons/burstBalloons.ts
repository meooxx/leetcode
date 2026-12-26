// https://leetcode.com/problems/burst-balloons/solutions/892552/for-those-who-are-not-able-to-understand-sq5m/

function maxCoins(nums: number[]): number {
	nums = [1, ...nums, 1]
	const dp = Array.from({ length: nums.length }, () => Array(nums.length).fill(0))

	const next = (i: number, j: number): number => {
		if (i > j) return 0
		// never use  i ==j, it is only valid at first and last element
		// e.g. next(2,2), at 5. the product = 3*5*8 insted of nums[i] ==5
		// if (i == j) return nums[i]
		if (dp[i][j]) return dp[i][j]
		// [ 1 (3 5 8) 1]
		let maxV = 0
		for (let last = i; last <= j; last++) {
			const left = next(i, last - 1)
			// it would be burst at the last 
			// at 5, it burst left and right first, the product is 1 *5 *1 when fianlly burst 5
			// because 3 8 had be burst
			const cur = nums[i - 1] * nums[last] * nums[j + 1]
			const right = next(last + 1, j)
			maxV = Math.max(maxV, left + cur + right)
		}
		dp[i][j] = maxV
		return maxV


	}

	return next(1, nums.length - 2)

};