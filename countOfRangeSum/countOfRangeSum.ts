function countRangeSum(nums: number[], lower: number, upper: number): number {

	const sums = Array(nums.length)
	for (let i = 0; i < nums.length; i++) {
		sums[i] = i == 0 ? nums[i] : sums[i - 1] + nums[i]
	}

	const divideMerge = (start: number, end: number): number => {
		if (start > end) return 0
		const mid = (start + end) >> 1
		const lCnt = divideMerge(start, mid)
		const rCnt = divideMerge(mid + 1, end)
		let count = lCnt + rCnt
		let rangeI = mid
		let rangeJ = mid
		let lessIdx = mid
		const sorted: number[] = []
		for (let i = 0; i <= mid; i++) {
			while (rangeI < end && sums[rangeI] - sums[i] < lower) rangeI++
			while (rangeJ < end && sums[rangeJ] - sums[i] <= upper) rangeJ++
			while (lessIdx < end && sums[lessIdx] < sums[i]) sorted.push(sums[lessIdx++])
			sorted.push(sums[i])
			count += rangeJ - rangeI
		}
		while (lessIdx < end) sorted.push(sums[lessIdx++])
		let idx = 0
		for (let i = start; i < end; i++) {
			nums[i] = sorted[idx++]
		}
		return count

	}

	return divideMerge(0, sums.length - 1)

};