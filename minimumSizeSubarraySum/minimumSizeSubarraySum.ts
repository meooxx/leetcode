function minSubArrayLen(target: number, nums: number[]): number {
	let sum = 0
	let answer = Infinity
	let right = 0
	let left = 0
	while (right < nums.length) {
		sum += nums[right]
		right++
		while (left < right && sum >= target) {
			answer = Math.min(right - left, answer)
			sum -= nums[left]
			left++
		}
	}
	return answer === Infinity ? 0 : answer
};