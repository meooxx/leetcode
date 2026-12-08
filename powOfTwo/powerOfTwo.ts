
//   pow(2, n)     2^n - 1
//    2   10            1  1
//    4   100          11  3
//    8   1000        111  7
//   16   10000      1111  15
// only contains 1 '1' in its first bit
// so we can simply & with n-1

function isPowerOfTwo(n: number): boolean {
	return n > 0 && (n & (n - 1)) == 0
};