function calculate(s: string): number {
	let n = 0
	let result = 0
	let sign = 1
	const stack: number[] = []
	// 1 calculate the result when encountering an operator
	// 2 push result and sign into the stack when comes a '('
	for (const char of s) {
		if (char.charCodeAt(0) >= '0'.charCodeAt(0) && char.charCodeAt(0) <= '9'.charCodeAt(0)) {
			n = n * 10 + Number(char)
		}
		// - 5 + 1
		else if (char == '+' || char == '-') {
			n *= sign
			result += n
			n = 0
			sign = char == '+' ? 1 : -1
		} else if (char == '(') {
			stack.push(result, sign)
			result = 0
			n = 0
			sign = 1
			// (1 + 2)
		} else if (char == ')') {
			result += n * sign

			result *= stack.pop()!
			result += stack.pop()!
			sign = 1
			n = 0
		}
	}
	result += n * sign
	return result
};