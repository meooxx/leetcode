function isPowerOfThree(n: number): boolean {
	// if (n < 0) return false
	if (n == 1) return true
	if (n < 3) return false
	while (n % 3 == 0) n /= 3
	return n == 1
};