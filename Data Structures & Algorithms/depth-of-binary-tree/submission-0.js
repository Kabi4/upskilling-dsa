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
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root, n = 1) {
        if (!root) return 0;
        let a = n;
        let b = n;
        if(root.left) {
            a = this.maxDepth(root.left, n + 1);
        } 
        if(root.right) {
            b = this.maxDepth(root.right, n + 1);
        }
        return Math.max(a, b);
    }
}
