function maxProduct(words: string[]): number {
	// use 26 bits to store a char
	// a = 1, b =10, c 100, abc 111,
	// set 1 on a 26 bits binary
	const nBits = Array(words.length).fill(0)
	const aCode = 'a'.charCodeAt(0)
	for (let i = 0; i < words.length; i++) {
		for (const c of words[i]) {
			nBits[i] |= 1 << (c.charCodeAt(0) - aCode)
		}
	}
	let answer = 0
	for (let i = 0; i < words.length; i++) {
		for (let j = i + 1; j < words.length; j++) {
			if ((nBits[i] & nBits[j]) == 0) {
				answer = Math.max(words[i].length * words[j].length, answer)
			}
		}
	}
	return answer

};