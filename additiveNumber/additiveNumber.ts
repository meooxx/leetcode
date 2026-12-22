// pick n1, 1 - l/2 digits
// [1] 1235
// pick n2,
// [1] (1) 234
// check the rest recursively


function isAdditiveNumber(num: string): boolean {
	const isValid = (x: number, y: number, start): boolean => {
		if (start == num.length) return true
		y = x + y
		x = y - x
		const sumStr = String(y)
		return num.startsWith(sumStr, start) && isValid(x, y, start + sumStr.length)

	}
	//
	for (let i = 1; i <= num.length >> 1; i++) {
		if (num[0] == '0' && i > 1) return false
		const n1 = Number(num.slice(0, i))
		for (let j = 1; Math.max(i, j) <= num.length - i - j; j++) {
			if (num[i] == '0' && j > 1) return false
			const n2 = Number(num.slice(i, i + j))
			if (isValid(n1, n2, i + j)) return true
		}

	}
	return false
};
