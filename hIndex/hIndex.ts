//                    hIndex <- 1+1+1 >=3     <-
//                            1  1  1 
// bucket               0 1 2 3 4 [5]
// citation count       0 1 2 3 4

function hIndex(citations: number[]): number {
	const bucket = Array(citations.length + 1).fill(0)
	for (const c of citations) {
		if (c >= citations.length) {
			bucket[citations.length]++
		} else {
			bucket[c]++
		}
	}
	let count = 0
	for (let i = bucket.length - 1; i >= 0; i--) {
		count += bucket[i]
		if (count >= i) return i
	}
	return 0
};