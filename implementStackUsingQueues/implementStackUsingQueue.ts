class MyStack {
	stack: number[] = []
	constructor() {

	}

	push(x: number): void {
		this.stack.push(x)
		let size = this.stack.length
		while (size-- > 1) {
			this.stack.push(this.stack.shift()!)

		}
	}

	pop(): number {

		return this.stack.shift()!

	}

	top(): number {
		const v = this.pop()!
		this.push(v)
		return v
	}

	empty(): boolean {
		return this.stack.length === 0
	}
}

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */