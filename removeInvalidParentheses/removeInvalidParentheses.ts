//https://leetcode.com/problems/remove-invalid-parentheses/solutions/75027/easy-short-concise-and-fast-java-dfs-3-ms-solution/

function removeInvalidParentheses(s: string): string[] {
	const answer: string[] = []
	// () )
	const remove = (str: string, lastIdx: number, lastInvalid: number, p0: string, p1: string) => {
		let count = 0
		for (let i = lastIdx; i < str.length; i++) {
			if (str[i] == p0) count++
			if (str[i] == p1) count--
			if (count >= 0) continue
			// try to remove extra p1
			for (let j = lastInvalid; j <= i; j++) {
				if (str[j] == p1 && (j === lastInvalid || str[j - 1] !== p1)) {
					remove(str.slice(0, j) + str.slice(j + 1), i, j, p0, p1)
				}
			}
			return
		}
		// ()(
		const reversedArr = [...str].reverse().join('')
		if (p0 == '(') {
			remove(reversedArr, 0, 0, ')', '(')
		} else {
			answer.push(reversedArr)
		}

	}
	remove(s, 0, 0, '(', ')')
	return answer
};