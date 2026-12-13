function missingNumber(nums: number[]): number {
	// 0 1 2 3      0 ^1 => [0 ^ 1] ^ 1 ^2
	//   [1 2 3 5]       => 0 ^ [1 ^ 1] ^2 ...
	//                   => 0^ 2 ...        
	// use autoincrement i to ^nums[i], leaving the missing number
	// and also skipping 5
	// and 0^x == x  

	let answer = 0
	for (let i = 0; i < nums.length; i++) {
		answer = answer ^ i ^ nums[i]
	}
	return answer ^ nums.length
}