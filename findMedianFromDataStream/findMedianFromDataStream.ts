type LessFunc = (a: number, b: number) => boolean
class MyStack {
	lessFunc: LessFunc
	stack: number[] = []
	constructor(
		lessFunc: LessFunc
	) {
		this.lessFunc = lessFunc
	}

	push = (n: number) => {
		this.stack.push(n)
		if (this.stack.length !== 0) {
			this.#shiftUp(this.stack.length - 1)
		}
	}
	#shiftUp = (index: number) => {
		let p = (index - 1) >> 1
		while (p >= 0) {
			if (this.lessFunc(this.stack[index], this.stack[p])) {
				this.#swap(p, index);
			} else {
				break
			}
			index = p
			p = (index - 1) >> 1
		}
	}
	#swap = (i: number, j: number) => {
		[this.stack[i], this.stack[j]] = [this.stack[j], this.stack[i]]
	}
	pop = (): number => {
		if (this.stack.length === 1) return this.stack.pop()
		const top = this.stack[0]

		this.stack[0] = this.stack.pop()!
		this.#shiftDown(0)
		return top
	}
	peek = (): number => {
		return this.stack[0]
	}
	#shiftDown = (index: number) => {
		while (index < this.stack.length) {
			let maxIndex = index
			let leftIndex = 2 * index + 1
			let rightIndex = 2 * index + 2
			if (leftIndex < this.stack.length && this.lessFunc(this.stack[leftIndex], this.stack[maxIndex])) {
				maxIndex = leftIndex
			}
			if (rightIndex < this.stack.length && this.lessFunc(this.stack[rightIndex], this.stack[maxIndex])) {
				maxIndex = rightIndex
			}
			if (maxIndex == index) return
			this.#swap(maxIndex, index)
			index = maxIndex

		}

	}

}

class StackMin extends MyStack {
	constructor() {
		super((a: number, b: number) => a < b)
	}
}
class StackMax extends MyStack {
	constructor() {
		super((a: number, b: number) => a > b)
	}
}



class MedianFinder {
	minStack: StackMin
	maxStack: StackMax
	size = 0
	constructor() {
		this.minStack = new StackMin
		this.maxStack = new StackMax
	}

	addNum(num: number): void {
		// 3 4     8
		if (this.size % 2 == 1) {
			this.maxStack.push(num)
			this.minStack.push(this.maxStack.pop()!)
		} else {
			// 4  8
			this.minStack.push(num)
			this.maxStack.push(this.minStack.pop()!)
		}
		this.size++
	}

	findMedian(): number {
		if (this.size % 2 == 0) {
			return (this.minStack.peek() + this.maxStack.peek()) / 2
		}
		return this.maxStack.peek();
	}
}
