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

// Calculate and compare the leftmost and rightmost depths.
// 1. Since this is a complete tree, the depths can differ by at most one.
//    If they are equal, the tree is perfect and contains 2^n - 1 nodes.
//           1
//        2      3
//      4  5    6
// 2. If the depths differ, count the left and right subtrees recursively.
//    Since both children are also complete trees, only one child needs further
//    recursion at each step; the other subtree can be counted in O(log n) time.
function countNodes(root: TreeNode | null): number {
	if (root == null) return 0
	let left = root
	let right = root
	let leftH = 0
	let rightH = 0
	while (left !== null) {
		left = left.left!
		leftH++
	}
	while (right != null) {
		right = right.right!
		rightH++
	}
	// complete tree
	if (leftH === rightH) return (1 << leftH) - 1
	return 1 + countNodes(root.left) + countNodes(root.right)
};