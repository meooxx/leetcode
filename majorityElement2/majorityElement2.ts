// Since we want to return elements that appeared more than ⌊n / 3⌋ times then atleast it must have appeared ⌊n / 3⌋ + 1 times.
// ⌊n / 3⌋ + 1 is greater than the third of the array so

// 	`⌊n/3⌋ + 1` * 3 > array size
// so there up to 2 majority

function majorityElement(nums: number[]): number[] {
	let m1 = NaN
	let m2 = NaN
	let count1 = 0
	let count2 = 0
	for (const n of nums) {
		if (n === m1) {
			count1++
		} else if (n == m2) {
			count2++
		} else if (count1 == 0) {
			m1 = n
			count1 = 1
		} else if (count2 == 0) {
			m2 = n
			count2 = 1
		} else {
			count1--
			count2--
		}
	}
	const answer = []
	count1 = 0
	count2 = 0
	for (const n of nums) {
		if (n == m1) count1++
		if (n == m2) count2++
	}
	if (count1 > Math.trunc(nums.length / 3)) {
		answer.push(m1)
	}
	if (count2 > Math.trunc(nums.length / 3)) {
		answer.push(m2)
	}
	return answer
};

