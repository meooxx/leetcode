function hIndex(citations: number[]): number {
	let left = 0
	let right = citations.length
	//  find the last item which is great than its index
	// 25 8 [4] 1 1     descending order
	// 1  2 [3] 4 5     1 based 

	// 1  1 [4] 8 25    asc order
	// 0  1 2 3 4      0 based
	//length-i
	// 5  4 3 2 1    somehow it was turned into Descending order
	while (left <= right) {
		const mid = (right + left) >> 1
		if (citations[mid] < citations.length - mid) {
			left = mid + 1
		} else if (citations[mid] > citations.length - mid) {
			right = mid - 1
		} else {
			return citations.length - mid
		}
	}
	return citations.length - left

};