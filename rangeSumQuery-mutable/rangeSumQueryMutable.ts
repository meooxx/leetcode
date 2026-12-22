class SegTree {
	left: SegTree | null = null
	right: SegTree | null = null
	start: number
	end: number
	total: number
	constructor(total: number, start: number, end: number) {
		this.total = total
		this.start = start
		this.end = end
	}
}
/**
 * 	    1  3 5
 * 1 recursively divide the array into 2 part  
 * 		total as root.val. left/right keep track sub segment
 * 			    9[0-2]
 *    4[0-1],    5[2-2],  
 *  1[0-0] 3[1-1] 
 * 
 * 2  update: find the exact range[index,index] update its val and their parent( total)
 * 		by checking the start/end, 
 * 			if start == right == index, we find it
 * 			else if index <=mid, check  its left child
 *    	else if index > right , check its right child
 * 		then update the total after the child is updated
 * 3 calculate the range
 * 	 we try to find [1,3] root tree [0, 9]
 * 					mid == 4(9/2), its at left
 * 	 we try to find [5,6], its at right
 * 	 we try to find [3,6] sum(0,4) + sum(5,6)
 *   		got the total only if start == left, end ==right 
 */

class NumArray {
	segTree: SegTree
	constructor(nums: number[]) {
		this.segTree = this.buildTree(nums, 0, nums.length)!
	}
	buildTree(nums: number[], left: number, right: number): SegTree | null {
		if (left > right) return null
		if (left == right) return new SegTree(nums[left], left, right)
		const mid = (right + left) >> 1
		const l = this.buildTree(nums, left, mid)
		const r = this.buildTree(nums, mid + 1, right)
		const tree = new SegTree((l?.total ?? 0) + (r?.total ?? 0), left, right)
		tree.left = l
		tree.right = r
		return tree
	}

	update(index: number, val: number): void {
		const updateVal = (tree: SegTree) => {
			if (index < tree.start || index > tree.end) return
			if (index == tree.start && tree.start == tree.end) {
				tree.total = val
				return
			}
			const mid = (tree.start + tree.end) >> 1
			if (index <= mid) {
				updateVal(tree.left!)
			} else {
				updateVal(tree.right!)
			}
			tree.total = (tree?.left?.total ?? 0) + (tree?.right?.total ?? 0)
		}
		updateVal(this.segTree)

	}

	sumRange(left: number, right: number): number {
		const sum = (tree: SegTree, l: number, r: number): number => {
			if (tree.start == l && tree.end == r) return tree.total
			const mid = (tree.start + tree.end) >> 1

			if (r <= mid) return sum(tree.left!, l, r)
			else if (l > mid) return sum(tree.right!, l, r)
			else return sum(tree.left!, l, mid) + sum(tree.right!, mid + 1, r)

		}
		// console.log(this.segTree)
		return sum(this.segTree, left, right)
	}
}

const na = new NumArray([1, 3, 5])
console.log(na.sumRange(0, 2))
na.update(1, 2)
console.log(na.sumRange(0, 2))

/**
 * Your NumArray object will be instantiated and called as such:
 * var obj = new NumArray(nums)
 * obj.update(index,val)
 * var param_2 = obj.sumRange(left,right)
 */