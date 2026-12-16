function findDuplicate(nums: number[]): number {
	let fast = 0
	let slow = 0
	do {
		fast = nums[nums[fast]]
		slow = nums[slow]
	} while (fast != slow)
	slow = 0
	while (slow != fast) {
		slow = nums[slow]
		fast = nums[fast]
	}
	// 1 3 2 - 4 
	return slow
};