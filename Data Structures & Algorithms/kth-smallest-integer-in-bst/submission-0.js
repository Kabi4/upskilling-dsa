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
    traverse(root, stack = []) {
        if(!root) return stack;
        
        this.traverse(root.left, stack);
        stack.push(root.val);
        this.traverse(root.right, stack);
        return stack;
    }
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        const s = this.traverse(root);
        return s[k-1];
    }
}
