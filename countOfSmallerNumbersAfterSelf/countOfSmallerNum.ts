


function countSmaller(nums: number[]): number[] {
	const newNums: Array<[number, number]> = nums.map((v, i) => [v, i])
	const result = Array(nums.length).fill(0)

	const mergeSort = (l: number, r: number): Array<[number, number]> => {
		if (l == r) return [newNums[r]]
		const mid = (l + r) >> 1
		const left = mergeSort(l, mid)
		const right = mergeSort(mid + 1, r)
		let i = 0
		let j = 0
		const sorted = []
		let countSmaller = 0
		// [3,4,7, 1,2,5] origin
		// mergeSort, split the array into left, right part
		// if any element in left > that in right, 
		// meaning that element is at right and smaller than the left one
												// left   right within an array
		// left   [3,4, 7]    [<3>,   1,2,]
		// right  [1,2, 5]    [3,<4>, (1,2) ,5]
		//                    [3,4,<7>, (1,2,5)]
	  // i reach '3', [1,2] in right array are samller 3
		// then: j reach '5' meaning no more element smaller 3, add the count to result[index]
		// i reach '4', reuse the countRight(of course [1,2] is smaller 4 as well).
		// i reach '7' whiel j at 5, 
		// [1,2,5] all are smaller 7 
		while (i < left.length && j < right.length) {
			if (left[i][0] > right[j][0]) {
				sorted.push(right[j])
				j++
				countSmaller++
			} else {
				result[left[i][1]] += countSmaller
				sorted.push(left[i])

				i++
			}
		}
		// left
		// [ 4, 5], [123]
		while (i < left.length) {
			result[left[i][1]] += countSmaller
			sorted.push(left[i++])


		}
		while (j < right.length) {
			sorted.push(right[j++])
		}

		return sorted
	}

	mergeSort(0, newNums.length - 1)
	return result

};


countSmaller([5, 2, 6, 1])