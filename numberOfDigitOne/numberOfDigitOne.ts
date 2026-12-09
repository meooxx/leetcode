function countDigitOne(n: number): number {
	// xyz d abc
	// count '1' in ten's hundred's bit
	// 
	//  1210 how many '1' in hundred's bit(100, 1xx, 1xx, 199 ) only 1 at hundred's contrute to total
	//                      1122
	//  1[1]00 - 1199       1[1]00 - 1122    122 + 1
	//   [1]00 - 199         [1]00 - 199
	// 1 * 100 + 100          1 * 100 + 122 + 1
	// d > 1                d = 1

	// y * 1xx                d == 0
	// y * 1xx + abc + 1      d == 1
	// y * 1xx + 1xx          d > 1
	let x = 1
	let answer = 0
	let cur = n
	// 122
	while (cur > 0) {
		const digits = cur % 10
		cur = Math.trunc(cur / 10)
		answer += cur * x
		digits == 1 ? answer += n % x + 1 : null
		digits > 1 ? answer += x : null
		x *= 10
	}
	return answer
};