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

    dfs(root) {
        if(!root) return [1, 0];
        const left = this.dfs(root.left);
        const right = this.dfs(root.right);
        const height = 1 + Math.max(left[1] || 0,right[1] || 0);

        const balanced = left[0] === 1 && right[0] === 1 && Math.abs(left[1] - right[1]) <= 1;
        return [balanced ? 1 :0 , height];
    }

    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(root) {
        const res = (this.dfs(root));
        return res[0] === 1;
    }
}
