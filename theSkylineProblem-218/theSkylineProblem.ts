function getSkyline(buildings: number[][]): number[][] {
	return getSkylineImpl(buildings)
};


function getSkylineImpl(buildings: number[][]): number[][] {
	// build array of [[left, height], [right, 0]]
	// equals [[left, -height], [right, height]]
	if (buildings.length == 1) {
		return [[buildings[0][0], buildings[0][2]], [buildings[0][1], 0]]
	}
	const midIdx = (buildings.length) >> 1
	// divide
	const left = getSkylineImpl(buildings.slice(0, midIdx))
	const right = getSkylineImpl(buildings.slice(midIdx))
	const result = []

	let i = 0
	let j = 0
	let x = -1
	// hint: the smartest thing is that put [left, 0]
	// into the arry to indicate that it is over.
	
	// leftH lasts in its range util it reaches at [left, 0] 
	// [2, 9,  10]
	// cover others in 2-9 
	let leftH = 0
	let rightH = 0
	let pre = 0
	// merge
	while (i < left.length && j < right.length) {
		const p1 = left[i]
		const p2 = right[j]
		if (p1[0] < p2[0]) {
			x = p1[0]
			leftH = p1[1]
			i++
		} else if (p2[0] < p1[0]) {
			x = p2[0]
			rightH = p2[1]
			j++
		} else {
			x = p1[0]
			leftH = p1[1]
			rightH = p2[1]
			i++
			j++
		}
		const maxH = Math.max(leftH, rightH)
		if (maxH != pre) {
			result.push([
				x, maxH
			])
			pre = maxH
		}
	}
	result.push(...left.slice(i), ...right.slice(j))
	return result
}