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

// calculate and compare left deepth and right depth 
// 1  as it is a complete tree, the difference between left and right depth is 1 the max
//           1
//        2      3
//      4  5  
// 2 if they are not equal, count left and rigth respectively
//   and because they are children are aslo complete tree
//    they will only traverse  one child, the others are complete tree,costing log(n)    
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