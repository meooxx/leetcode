function summaryRanges(nums: number[]): string[] {
	if (nums.length == 0) return []
	if (nums.length == 1) return [String(nums[0])]
	let start = nums[0]
	let answer: string[] = []
	nums.push(nums[nums.length - 1])
	for (let i = 1; i < nums.length; i++) {
		if (nums[i] - 1 != nums[i - 1]) {
			answer.push(nums[i - 1] == start ? String(start) : `${start}->${nums[i - 1]}`)
			start = nums[i]
		}
	}
	return answer
};