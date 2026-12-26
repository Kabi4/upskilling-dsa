/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {

    traverse(root, stack = [], value=-Infinity) {
        if(!root) return stack;
        if(root.val >= value) {
            stack.push(root.val);
        }
        this.traverse(root.left,stack,Math.max(root.val, value));
        this.traverse(root.right,stack,Math.max(root.val, value));
        return stack;
    }
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    goodNodes(root) {
        const res = this.traverse(root);
        return res.length;
    }
}
