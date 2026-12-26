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
        if(!root) return [0,0];

        const left = this.dfs(root.left);
        const right = this.dfs(root.right);

        // console.log(left,right);

        let dia = Math.max(right[1] + left[1] + 1,right[0]);
        dia = Math.max(dia,left[0]);
        const height = 1 + Math.max(right[1] , left[1]);

        return [dia, height]
    }

    /**
     * @param {TreeNode} root
     * @return {number}
     */
    diameterOfBinaryTree(root) {
        console.log(this.dfs(root));
        return this.dfs(root)[0]-1;
    }
}
