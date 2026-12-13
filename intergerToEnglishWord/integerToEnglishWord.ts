function numberToWords(num: number): string {
	if (num == 0) return 'Zero'
	const less10 = [
		'', 'One', 'Two', 'Three', 'Four', 'Five', "Six",
		'Seven', "Eight", 'Nine'
	]

	const less20 = [
		'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', "Sixteen",
		'Seventeen', "Eighteen", 'Nineteen'
	]
	const less100 = [
		'', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', "Sixty",
		'Seventy', "Eighty", 'Ninety'
	]

	const thousand = [
		'', 'Thousand', 'Million', 'Billion'
	]

	let result = []
	let tIndex = 0
	const encode = (d: number): string => {
		const curr = []
		if (d >= 100) {
			const index = Math.trunc(d / 100)
			curr.push(less10[index], "Hundred")
			d %= 100
		}
		// 562
		if (d >= 20) {
			const index = Math.trunc(d / 10)
			curr.push(less100[index])
			d %= 10
		}
		// 12
		if (d >= 10) {
			curr.push(less20[d % 10])
			d = 0
		}
		if (d > 0) {
			curr.push(less10[d])
			d = 0
		}
		return curr.join(' ').trim()
	}
	while (num > 0) {
		const d = num % 1000
		const encodedDecimal = encode(d)
		if (encodedDecimal != '') {
			result.unshift(thousand[tIndex])
			result.unshift(encodedDecimal)
		}


		num = Math.trunc(num / 1000)
		tIndex++
	}
	return result.join(' ').trim()

};