function combinationSum3(k: number, n: number): number[][] {
	const result: number[][] = []
	next(1, n, [], k, result)
	return result
};

function next(start: number, target: number, curr: number[], k: number, result: number[][]) {
	if (target == 0 && k == 0) {
		result.push([...curr])
		return
	}
	if (target <= 0 || k <= 0) return
	for (let i = start; i <= 9; i++) {
		curr.push(i)
		next(i + 1, target - i, curr, k - 1, result)
		curr.pop()
	}

}