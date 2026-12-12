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

function binaryTreePaths(root: TreeNode | null): string[] {
	const result = [] as string[]
	if (root == null) return result
	const next = (n: TreeNode, curr: number[]) => {
		curr.push(n.val)
		if (n.left == null && n.right == null) {
			result.push(curr.join('->'))
			return
		}

		n.left !== null ? next(n.left, [...curr]) : null
		n.right !== null ? next(n.right, [...curr]) : null
	}
	next(root, [])
	return result
};
