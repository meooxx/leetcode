function addOperators(num: string, target: number): string[] {
	const answer: string[] = []
	const next = (sum: number, pre: number, start: number, path: string[]) => {
		if (start == num.length) {
			if (sum == target) {
				answer.push(path.join(''))

			}
			return
		}
		for (let end = start; end < num.length; end++) {
			const nStr = num.slice(start, end + 1)
			const n = Number(nStr)
			// 105 5
			// 1 * 05 ❌
			if (num[start] == '0' && end != start) return
			if (start == 0) {
				next(n, n, end + 1, [nStr])
			} else {
				const tmp = [...path, '+', nStr]

				next(sum + n, n, end + 1, tmp)
				tmp[path.length] = '-'
				next(sum - n, -n, end + 1, tmp)
				tmp[path.length] = '*'
				next(sum - pre + pre * n, pre * n, end + 1, tmp)
			}


		}
	}
	next(0, 0, 0, [])
	return answer
};


// addOperators('123', 6)