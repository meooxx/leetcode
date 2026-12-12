
// n = d0 + d1 * 10, d2*100...dk*1000000
// n = d0 + d1*(9*1+1) +d2(9*11+1).. dk(9*111.. + 1)

// extract 1 from parenthese
// n = d0 + d1 + d2+dk + 9(d1*1 + d2*11 + dk*111)
// n%9 = d0 + d1 + d2+dk
function addDigits(num: number): number {
	if (num == 0) return 0
	return num % 9 === 0 ? 9 : num % 9

}