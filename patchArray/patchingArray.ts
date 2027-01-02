
//         1        3        10
//         1  [2]missing   3  [6]   10
//range from 0- [1] [3]  [6] [12]  [22]
// Extends the range by adding an existing num,
// or adding `missing` itself to maximize the range.
// for example  [1 2] 
//    1 missing == 1 less or equal 1
//    2 missing == 2 <= 2, extending the range to 4
//    3 [0, 4) + 3 => [0, 7)
// then extend to 14 by addint itsleft 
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