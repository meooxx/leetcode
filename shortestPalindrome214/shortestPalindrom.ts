

function shortestPalindrome(s: string): string {
	// abc ab abc ab  ddd
	// 000 12 123 45  000
	const getTable = (pattern: string): Array<number> => {
		let i = 0
		let j = 1
		const table = Array(pattern.length).fill(0)
		while (j < pattern.length) {
			if (pattern[j] == pattern[i]) {
				i++
				table[j] = i
				j++
			} else {
				if (i !== 0) {
					i = table[i - 1]
				} else {
					j++
				}
			}
		}
		return table
	}
	const reversed = [...s].reverse().join('')
	const newStr = s + '#' + reversed
	const table = getTable(newStr)
	// abac # caba
	//         123
	//final => c + abac
	const rightIdx = table[table.length - 1]
	return reversed.slice(0, reversed.length - rightIdx) + s
};