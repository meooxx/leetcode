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
	// 2[cur]34 
	// only counts 1 at cur's position, cur in, 1, 10, 100, 1000,...
	// case1: 2[2]34如果 cur > 1, curr can be 1, 2,3,4,5,6...
	// 		but only 1 contributes to total(only count cur's position)
	//    even cur >1. then counts + 100 == 2100-2199
	// case2: 2[1]34 cur == 1,  
	//    1xx([1]00, [1]01, [1]02, [1]03,...[1]34) but only counts 1 at cur postion 
	// 		counts += 2100 -2134 == 2134%100 + 1
	// case3: 2[0]34 cur == 0,  counts + 0 
	// continuously sum up blow range:
	// 1[1]00 - 1[1]99      
	//  [1]00 -     99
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