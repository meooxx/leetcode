package main

// the first run ^ get a^b, cuz' only a and is unique
// 1, 2, 1, 3,2,5
// after first run, we can obtain result of 6( 3 ^5 == 6 == 110),
// which indicates that the first 2 bits are different between 3, 5
// so we can use arbitary `1` bit to partition the array nums into two groups
// e.g. 010
// xor each other
// 10 10 11   ^ 010 == 1 => 10 ^ 10 ^11 => 11
// 1  1  3    ^ 010 == 0 => 1 ^ 1 ^ 3   => 3
// the same goes for 100
func singleNumber(nums []int) []int {
	diff := 0
	for i := range nums {
		diff ^= nums[i]
	}
	// got last bit 1
	// ~diff result in the last '1' bit was changed to '0',
	// and bits after it were change to '1'
	// then add 1 to it, it will restore back to 1.
	//  a= 10010000 -> ~a => 011[0]1111 => +1 => 011[1]0000
	// a & (~diff + 1) => 000[1]0000
	// while ~diff+1 == -diff
	diff &= -diff
	result := []int{0, 0}
	for i := range nums {
		if diff&nums[i] == 0 {
			result[0] ^= nums[i]
		} else {
			result[1] ^= nums[i]
		}
	}
	return result
}
