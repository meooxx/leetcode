/**
 Do not return anything, modify nums in-place instead.
 */
function wiggleSort(nums: number[]): void {
	const coped = [...nums]
	coped.sort((a, b) => a - b)
	let i = coped.length - 1
	for (let index = 1; index < nums.length; index += 2) {
		nums[index] = coped[i--]
	}
	for (let index = 0; index < nums.length; index += 2) {
		nums[index] = coped[i--]
	}
};