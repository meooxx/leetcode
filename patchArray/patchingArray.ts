
//         1        3        10
//         1  [2]   3  [6]   10
//range0- [1] [3]  [6] [12]  [22]
function minPatches(nums: number[], n: number): number {
	let answer = 0
	let missing = 1
	let i = 0
	while (missing <= n) {

		if (i < nums.length && missing >= nums[i]) {
			missing += nums[i++]
		} else {
			missing += missing
			answer++
		}
	}
	return answer

};