

function removeDuplicateLetters(s: string): string {
	const lastIdx: Map<string, number> = new Map

	for (let i = 0; i < s.length; i++) {
		lastIdx.set(s[i], i)
	}
	const stack: string[] = []
	const seen: Map<string, boolean> = new Map
	for (let index = 0; index < s.length; index++) {
		const c = s[index]
		// [] c
		if (stack.length == 0) {
			stack.push(c)
			seen.set(c, true)
		} else {
			// [c], 'c'
			if (seen.get(c)) continue
			// [b]  'c'
			if (c > stack[stack.length - 1]) {
				stack.push(c)
				seen.set(c, true)
			}
			// [b,c] [a]
			else {
				for (let i = stack.length - 1; i >= 0; i--) {
					// check if duplication exists after curr index
					if (stack[i] > c && lastIdx.get(stack[i])! > index) {
						const top = stack.pop()!
						seen.set(top, false)
					} else {
						break
					}
				}
				stack.push(c)
				seen.set(c, true)
			}
		}
	}
	return stack.join('')


};


removeDuplicateLetters('cbacdcbc')