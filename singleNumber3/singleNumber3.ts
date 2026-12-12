

// explanation: review 300.go

function singleNumber(nums: number[]): number[] {
	let diff = 0
	for (const n of nums) {
		diff ^= n
	}
	// because: ~diff + 1 == -diff
	const mask = diff & -diff // got the last '1' bit 
	const result = [0, 0]
	for (const n of nums) {
		// 1 indicates two bits are different because of XOR
		// automatically divide 2 target nums into 2 groups
		if ((n & mask) === 0) {
			result[0] ^= n
		} else {
			result[1] ^= n
		}
	}
	return result
};