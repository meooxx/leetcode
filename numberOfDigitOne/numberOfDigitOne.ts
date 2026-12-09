function countDigitOne(n: number): number {
	// xyz d abc
	// count '1' in ten's hundred's bit
	// 
	//  count how many '1' in x's bit(x in 100, 1xx, 1xx, 199 ) only 1 at hundred's contrute to the total
	//  2210                      2122
	//               d > 1                        d = 1
	//  2[1]00 - 2199  100       2[1]00 - 2122    122 + 1    

	//  1[1]00 - 1199       		1[1]00 - 1[1]99  
	//   [1]00 - 199         		[1]00 - 199
	// 2 * 100 + 100         		1 * 100 + 122 + 1
	//               			d = 1

	// y * 1xx                d == 0
	// y * 1xx + abc + 1      d == 1
	// y * 1xx + 1xx          d > 1
	let x = 1
	let answer = 0
	let cur = n
	// 111 
	// only counts 1 at x's position, x in, 1, 10, 100, 1000,...
	// 110 - 111    x = 10, 111%10  + 1    
	//  10 - 19      111//10 * 10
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