function computeArea(ax1: number, ay1: number, ax2: number, ay2: number, bx1: number, by1: number, bx2: number, by2: number): number {
	/**

	 * 
	 */


	// use the less x of 2 as right boundary of overlap
	// use the larger x of 2 as the left boundary of overlap
	const right = Math.min(ax2, bx2)
	const left = Math.max(ax1, bx1)
	const width = right - left
	const top = Math.min(ay2, by2)
	const bottom = Math.max(by1, ay1)
	const height = top - bottom
	let overlap = width * height
	if (width < 0 || height < 0) {
		overlap = 0
	}
	return (ax2 - ax1) * (ay2 - ay1) + (bx2 - bx1) * (by2 - by1) - overlap

};