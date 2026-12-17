function wordPattern(pattern: string, s: string): boolean {
	const wordArray = s.split(' ')
	const map = new Map<string, string>()
	const wordMap = new Map<string, string>()
	let i = 0
	for (; i < pattern.length; i++) {
		const char = pattern[i]

		if (!map.has(char)) {
			map.set(char, wordArray[i])

		}

		if (!wordMap.has(wordArray[i])) {
			wordMap.set(wordArray[i], char)
		}
		if (map.get(char) !== wordArray[i]) return false
		if (char != wordMap.get(wordArray[i])) return false
	}
	return i == wordArray.length
};