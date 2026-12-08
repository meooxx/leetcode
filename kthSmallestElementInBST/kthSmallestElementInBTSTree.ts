
import { TreeNode } from '../types.ts'
/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */

function kthSmallest(root: TreeNode | null, k: number): number {
	const stack: TreeNode[] = []
	let cur = root
	while (cur != null || stack.length > 0) {
		while (cur != null) {
			stack.push(cur)
			cur = cur.left
		}
		const root = stack.pop()!

		if (k == 1) return root.val
		k--
		cur = root.right
	}
	return -1
};