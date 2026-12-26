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

    traverse(root, value = -Infinity) {
        if(!root) return 0;
        const good = root.val >= value ? 1 : 0;
        const next = Math.max(root.val, value);
        return good + this.traverse(root.left, next) + this.traverse(root.right, next);
    }
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    goodNodes(root) {
        const res = this.traverse(root);
        return res;
    }
}
