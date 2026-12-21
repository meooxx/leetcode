class NumArray {
	presum: number[]
	constructor(nums: number[]) {
		this.presum = Array(nums.length)
		this.presum[0] = nums[0]
		this.presum[-1] = 0
		for (let i = 1; i < nums.length; i++) {
			this.presum[i] = this.presum[i - 1] + nums[i]
		}
	}

	sumRange(left: number, right: number): number {
		return this.presum[right] - this.presum[left - 1]
	}
}

/**
 * Your NumArray object will be instantiated and called as such:
 * var obj = new NumArray(nums)
 * var param_1 = obj.sumRange(left,right)
 */