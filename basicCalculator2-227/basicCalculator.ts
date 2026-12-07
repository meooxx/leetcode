function calculate(s: string): number {
	let n = 0
	let sign = '+'
	const stack: number[] = []
	s += '+'
	for (const char of s) {
		if (char >= '0' && char <= '9') {
			n = n * 10 + Number(char)
		} else if (char == '+' || char == '-' || char == '*' || char == '/') {
			switch (sign) {
				case '+': {
					stack.push(n)
					break
				}
				case '-': {
					stack.push(-n)
					break
				}
				case '*': {
					const v = stack.pop()!
					stack.push(v * n)

					break
				}
				case '/': {
					const v = stack.pop()!
					stack.push(~~(v / n))
				}
			}
			n = 0
			sign = char
		}
	}
	return stack.reduce((a, b) => a + b)
};