/**
 * // This is the Iterator's API interface.
 * // You should not implement it, or speculate about its implementation
 * class Iterator {
 *      hasNext(): boolean {}
 *
 *      next(): number {}
 * }
 */

class PeekingIterator {
	seen: number = null
	iterator: Iterator
	constructor(iterator: Iterator) {
		this.iterator = iterator
	}

	peek(): number {
		if (this.seen) {
			return this.seen
		}
		this.seen = this.next()
		return this.seen

	}

	next(): number {
		if (this.seen) {
			const v = this.seen
			this.seen = null
			return v
		}
		return this.iterator.next()
	}

	hasNext(): boolean {
		if (this.seen) return true
		return this.iterator.hasNext()
	}
}

/**
 * Your PeekingIterator object will be instantiated and called as such:
 * var obj = new PeekingIterator(iterator)
 * var param_1 = obj.peek()
 * var param_2 = obj.next()
 * var param_3 = obj.hasNext()
 */