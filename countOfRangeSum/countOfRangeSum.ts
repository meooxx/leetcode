// https://leetcode.com/problems/count-of-range-sum/solutions/77990/share-my-solution-by-dietpepsi-1g5d/
// prefixsum  [1,2]   [3,4]
// check if any sum in right array subtract that is in left  is in range
// count++

function countRangeSum(nums: number[], lower: number, upper: number): number {
	const sums = Array(nums.length + 1).fill(0)
	for (let i = 0; i < nums.length; i++) {
		sums[i + 1] = sums[i] + nums[i]
	}
	// [0, 0]
	const divideMerge = (left: number, right: number): number => {
		if (right - left <= 1) return 0
		const mid = (left + right) >> 1
		const nL = divideMerge(left, mid)
		const nR = divideMerge(mid, right)

		let count = nL + nR
		let lIdx = mid
		let rIdx = mid
		let lessIdx = mid
		const sorted: number[] = []
		for (let i = left; i < mid; i++) {
			while (lIdx < right && sums[lIdx] - sums[i] < lower) lIdx++
			while (rIdx < right && sums[rIdx] - sums[i] <= upper) rIdx++
			// 1 push any element  is less than sums[i] in the right
			while (lessIdx < right && sums[lessIdx] < sums[i]) {
				sorted.push(sums[lessIdx++])
			}
			// 2 then push sums[i] keep elements in order
			// 3 the trick is we don't push the rest of right array 
			//   because it is in-place order, they end up stay at right place
			//  [2 4] [3,5]  push(2), => push (3) => push(4)
			// origin: [2,4,3,5] => nums[left..right] = [2,3,4] 
			//  5 doesn't need to be moved at all
			sorted.push(sums[i])
			count += rIdx - lIdx
		}
		for (let i = 0; i < sorted.length; i++) {
			sums[left + i] = sorted[i]
		}
		return count

	}
	return divideMerge(0, sums.length)
};