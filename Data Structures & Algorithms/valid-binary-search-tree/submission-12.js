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

    checkValid(root, left=-Infinity, right=Infinity) {
        if(!root) return true;
        if(!(left<root.val && root.val < right)) {
            return false;
        }
        return (
            this.checkValid(root.left, left, root.val) && this.checkValid(root.right, root.val, right)
        )
    }

    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isValidBST(root) {
        return this.checkValid(root);
    }
}
