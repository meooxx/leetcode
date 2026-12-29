// https://leetcode.com/problems/create-maximum-number/solutions/77287/c-16ms-fastest-beats-97/

// try to pick different i(from 0 to the arr.length) and k -i digits from repective arr
//     use stack to get maxArr digits [1,3,2]
//     e.g. pick 2 we got [3,2] while  maintain The relative order of the digits
//     process:	push [1], pop 1 , push (3) because 3>1, and the rest numbers are enough 
//     e.g. pick 3, only one combination [1,3,2]
//
// the merge two maxArr
// notice: if respondent digits are same, keep comparing the rest
function maxNumber(nums1: number[], nums2: number[], k: number): number[] {
	if (k == 0) return [0]
	const getMaxArr = (arr: number[], n: number): number[] => {
		const stack = Array(n) as number[]
		let index = 0
		for (let i = 0; i < arr.length; i++) {
			// index > 0, indicating that stack is not empty
			// stack[index] <arr[i], checking if the last stack element is less than curr
			// n- index < arr.length-i, checking if arr remains enough elements
			while (index > 0 && stack[index - 1] < arr[i] && n - index < arr.length - i) {
				index--
			}
			if (index < n) {
				stack[index++] = arr[i]
			}
		}
		return stack
	}
	const merge = (a1: number[], a2: number[]): number[] => {
		let i = 0
		let j = 0
		const merged: number[] = []
		const greater = (i: number, j: number): boolean => {
			while (i < a1.length && j < a2.length && a1[i] == a2[j]) {
				i++
				j++
			}
			if (j == a2.length) return true
			if (i < a1.length && a1[i] > a2[j]) return true
			return false
		}
		while (i < a1.length && j < a2.length) {
			if (greater(i, j)) {
				merged.push(a1[i++])

			} else {
				merged.push(a2[j++])
			}
		}
		merged.push(...a1.slice(i), ...a2.slice(j))
		return merged

	}
	let answer = Array(k).fill(0)
	// take all nums2 or 0
	// [1,2,3]  [4,5,6]   k = 5,
	// or k = 1, take 0 from start
	for (let i = Math.max(0, k - nums2.length); i <= nums1.length && i <= k; i++) {
		// initially i= k-nums2.length
		// take k-nums2.length. then i++ 
		const arr1 = getMaxArr(nums1, i)
		// k-i == nums2.length, taking all [4,5,6] then i++ take 2, then 1,0
		const arr2 = getMaxArr(nums2, k - i)
		// console.log(arr1, arr2)
		const merged = merge(arr1, arr2)
		for (let i = 0; i < merged.length; i++) {
			if (merged[i] == answer[i]) continue
			else if (merged[i] > answer[i]) {
				answer = merged
			} else break
		}
	}
	return answer
};

// maxNumber([6, 7], [6, 0, 4], 5)