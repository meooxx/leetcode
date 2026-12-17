function canWinNim(n: number): boolean {

	// 0 1 2 3 4  5 6 7 8
	// 0 T T T F  T T T F
	return n % 4 !== 0

};