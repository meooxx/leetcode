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

/*
 * Encodes a tree to a single string.
 */
function serialize(root: TreeNode | null): string {
	if (root == null) return '#'
	const curr: (string | number)[] = [root.val]
	curr.push(serialize(root.left))
	curr.push(serialize(root.right))
	return curr.join(',')
};

/*
 * Decodes your encoded data to tree.
 */
function deserialize(data: string): TreeNode | null {
	if (data == '') return null

	const nodes = data.split(',')
	const deserializeImpl = () => {

		// '1,2,#,#, 3'
		const node = nodes.shift()!
		if (!node || node == '#') return null
		const tree = new TreeNode(Number(node))
		tree.left = deserializeImpl()
		tree.right = deserializeImpl()
		return tree
	}
	return deserializeImpl()

};


/**
 * Your functions will be called as such:
 * deserialize(serialize(root));
 */