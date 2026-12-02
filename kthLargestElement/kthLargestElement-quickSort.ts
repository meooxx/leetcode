function findKthLargest(nums: number[], k: number): number {


	const quickSort = (left: number, right: number, count: number): number => {
		const pivot = nums[right]
		let i = left
		let j = right - 1
		// i <= j, for  1 2 (6) 
		// to ensure that i move to index of 6
    // if use i < j, then i would stop at index of 2
		while (i <= j) {
			// 1 2  7 8  [6]
			while (i <= j && nums[i] < pivot) {
				i++
			}
			while (j >= i && nums[j] >= pivot) {
				j--
			}
			if (i < j) {
				[nums[i], nums[j]] = [nums[j], nums[i]]
			}
		}

		[nums[i], nums[right]] = [nums[right], nums[i]];
		const size = right - i + 1
		if (size == count) { return pivot }
		if (size > count) return quickSort(i + 1, right, count)
		// 1 3  5 6 [4], k =4
		else return quickSort(left, j, count - size)

	}
	return quickSort(0, nums.length - 1, k)

}