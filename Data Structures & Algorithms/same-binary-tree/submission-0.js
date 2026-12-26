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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p, q) {
        if(!p && !q) return true;
        let pm = p?.val, pr = p?.right, pl = p?.left;
        let qm = q?.val, qr = q?.right, ql = q?.left;

        if (qm!==pm) return false;

        return this.isSameTree(pr,qr) && this.isSameTree(pl,ql);
    }
}
