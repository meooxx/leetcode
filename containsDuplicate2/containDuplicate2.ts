function containsNearbyDuplicate(nums: number[], k: number): boolean {
	const newSet = new Set<number>()
	// i-j <=k => i-k <=j
	for (let i = 0; i < nums.length; i++) {
		if (i - k - 1 >= 0) {
			newSet.delete(nums[i - k - 1])
		}
		if (newSet.has(nums[i])) return true
		newSet.add(nums[i])
	}
	return false
};