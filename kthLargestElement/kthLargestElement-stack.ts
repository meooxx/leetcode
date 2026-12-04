
class MStack {
	stack: number[] = []

	push(n: number) {
		this.stack.push(n)
		if (this.stack.length !== 0) {
			this.#up(this.stack.length - 1)
		}
	}
	#up(index: number) {
		let p = (index - 1) >> 1
		while (p >= 0 && this.stack[p] > this.stack[index]) {

			this.#swap(p, index)
			index = p
			p = (index - 1) >> 1


		}

	}
	#swap(a: number, b: number) {
		[this.stack[a], this.stack[b]] = [this.stack[b], this.stack[a]]
	}

	pop(): number | null {
		if (this.stack.length < 1) return null
		const top = this.stack[0]
		this.stack[0] = this.stack.pop()!
		this.#down(0)
		return top
	}
	#down(index: number) {
		let maxIndex = index
		while (maxIndex < this.stack.length) {
			const left = 2 * index + 1
			const right = 2 * index + 2
			maxIndex = index
			if (left < this.stack.length && this.stack[maxIndex] > this.stack[left]) {
				maxIndex = left
			}
			if (right < this.stack.length && this.stack[maxIndex] > this.stack[right]) {
				maxIndex = right
			}
			if (maxIndex === index) break
			this.#swap(index, maxIndex)
			index = maxIndex
		}


	}
	peek(): number {
		return this.stack[0]
	}
}




function findKthLargest(nums: number[], k: number): number {
	const miniStack = new MStack()
	let count = 0
	for (const n of nums) {
		miniStack.push(n)
		if (count < k) {
			count++
		} else {
			miniStack.pop()
		}
	}
	// console.log(miniStack)
	return miniStack.peek()
};