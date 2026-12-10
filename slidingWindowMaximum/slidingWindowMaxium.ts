function maxSlidingWindow(nums: number[], k: number): number[] {
	const stack: number[] = [] // max, smaller, smaller
	// 4 1 2 5
	// 4
	// 4 1  push(index of 1)
	// 4 2  push(index of 2)
	// 5   push(index of 5) while pop all the element are less than 5
	// which means the stack[0](index) is the latest and valid maximum of current window
	// it also save the element index which are less than stack[0], 
	// they are potential maximum when 0 is out of the window
	const result: number[] = []
	for (let i = 0; i < nums.length; i++) {
		for (let j = stack.length - 1; j >= 0 && nums[i] >= nums[stack[j]]; j--) {
			stack.pop()
		}

		stack.push(i)
		if (i - k + 1 > stack[0]) {
			stack.shift()
		}
		if (i - k + 1 >= 0) {
			result.push(nums[stack[0]])
		}
	}
	return result
};