function findOrder(numCourses: number, prerequisites: number[][]): number[] {
	const edges = new Map<number, number>()
	const deps = new Map<number, Array<number>>()
	for (let i = 0; i < numCourses; i++) {
		deps.set(i, [])
		edges.set(i, 0)
	}
	for (const pre of prerequisites) {
		edges.set(pre[0], edges.get(pre[0])! + 1)
		deps.get(pre[1])!.push(pre[0])
	}
	const stack: number[] = []
	const answer: number[] = []
	for (const [key, val] of edges) {
		if (val === 0) stack.push(key)
	}
	while (stack.length > 0) {
		const pre = stack.shift()!
		answer.push(pre)
		for (const val of deps.get(pre)!) {
			edges.set(val, edges.get(val)! - 1)
			if (edges.get(val)! == 0) {
				stack.push(val)
			}
		}
	}
	for (const val of edges.values()!) {
		if (val > 0) return []
	}
	return answer
}; 