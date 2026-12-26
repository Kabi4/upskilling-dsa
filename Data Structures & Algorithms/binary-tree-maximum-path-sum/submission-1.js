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
    maxPathSum(root) {
         if(!root) return 0;
        const down = new Map();
        const stack = [];
        let cur = root;
        let last = null;
        let best = -Infinity;
        while(cur || stack.length) {
            while(cur) {
                stack.push(cur);
                cur = cur.left;
            }
            const node = stack[stack.length-1];
            if(node.right && node.right !== last) {
                cur = node.right;
            } else {
                stack.pop();
                const leftGain = node.left ? Math.max(down.get(node.left), 0) : 0;
                const rightGain = node.right ? Math.max(down.get(node.right), 0) : 0;
                if(node.left) down.delete(node.left);
                if(node.right) down.delete(node.right);
                best = Math.max(best, node.val + leftGain + rightGain);
                down.set(node, node.val + Math.max(leftGain, rightGain));
                last = node;
            }
        }
        return best;
    }
}
