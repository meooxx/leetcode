function containsNearbyAlmostDuplicate(nums: number[], indexDiff: number, valueDiff: number): boolean {
	const bucket = new Map<number, number>()
	// e.g. valueDiff 3 => windowsize = 4
	//  0, 1, 2, 3  in the same bucket and max diff is 3
	// if it is 3 => only 0 , 1, 2 included in the bucket
	const window = valueDiff + 1
	for (let i = 0; i < nums.length; i++) {
		const m = Math.floor(nums[i] / window)
		if (bucket.has(m)) return true
		// in the same bucket, indicating that 
		// value diff is less then valueDiff
		if (bucket.has(m - 1) && Math.abs(nums[i] - bucket.get(m - 1)!) <= valueDiff) return true
		if (bucket.has(m + 1) && Math.abs(nums[i] - bucket.get(m + 1)!) <= valueDiff) return true
		// only store nums[i]
		// because for example, 3, 2, 0, all in the bucket 0
		// it returns true when iterate through nums at 3
		// so we can only save one n in bucket
		bucket.set(m, nums[i])

		// out of the index diff range
		if (i >= indexDiff) {
			const pre = Math.floor(nums[i - indexDiff] / window)
			bucket.delete(pre)
		}
	}
	return false
};