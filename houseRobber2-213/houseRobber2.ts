function rob(nums: number[]): number {
	if (nums.length == 1) return nums[0]
	let prepre = 0
	let pre = 0
	for (let i = 0; i < nums.length - 1; i++) {
		const temp = pre
		pre = Math.max(pre, prepre + nums[i])
		prepre = temp
	}
	let maxMoney = pre
	pre = 0
	prepre = 0
	for (let i = 1; i < nums.length; i++) {
		const temp = pre
		pre = Math.max(pre, prepre + nums[i])
		prepre = temp
	}
	return Math.max(maxMoney, pre)
};