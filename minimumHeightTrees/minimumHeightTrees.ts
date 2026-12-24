function findMinHeightTrees(n: number, edges: number[][]): number[] {
	if (n == 1) return [0]
	const graph = new Map<number, Set<number>>()
	for (let i = 0; i < n; i++) {
		graph.set(i, new Set<number>())
	}
	for (const edge of edges) {
		graph.get(edge[0])!.add(edge[1])
		graph.get(edge[1])!.add(edge[0])
	}
	const stack: number[] = []
	for (const [key, val] of graph.entries()) {
		if (val.size == 1) stack.push(key)
	}
	let remaining = n
	// its undirected so it alwasy has 2 or 1 nodes 
	// depends on the number of nodes
	// e.g. 2 nodes both are valid
	//   2      1
	//  1        2
	while (remaining > 2) {
		let size = stack.length
		remaining -= size
		while (size-- > 0) {
			const v = stack.shift()!
			for (const k of graph.get(v)!.keys()) {
				const kMap = graph.get(k)!
				kMap.delete(v)
				if (kMap.size == 1) {
					stack.push(k)
				}
			}




		}
	}
	return stack
};