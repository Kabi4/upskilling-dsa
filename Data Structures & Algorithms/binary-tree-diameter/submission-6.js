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
        // find depth of left and right paths
        // keep track of largest

        let longest = 0

        function recDfs(node) {
            if (node === null) return 0

            const leftDepth = recDfs(node.left)
            const rightDepth = recDfs(node.right)

            const diameter = leftDepth + rightDepth + 1
            if (diameter > longest) {
                longest = diameter
            }

            return Math.max(leftDepth, rightDepth) + 1
        }
        recDfs(root)
        return longest-1
    }
}
