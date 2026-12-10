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

function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
	if (root == null) return null
	const max = Math.max(p.val, q.val)
	const min = Math.min(p.val, q.val)
	while (true) {
		if (root.val >= min && root.val <= max) {
			return root
		} else if (root.val > max) {
			root = root.left
		} else if (root.val < min) {
			root = root.right
		}
	}
	return null

};