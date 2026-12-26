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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        if(!root && !subRoot) return true;
        if((!root && subRoot) || (root && !subRoot)) return false;
        if(root.val === subRoot.val) {
            let res = true;
            let s1 = [root];
            let s2 = [subRoot];
            while(s1.length || s2.length) {
                if(s1.length!==s2.length) {
                    res = false;
                    break;
                }
                const s11 = [];
                const s22 = [];
                
                while(s1.length) {
                    const s = s1.pop();
                    const e = s2.pop();
                    if(s?.val !== e?.val) {
                        res = false;
                        break;
                    }
                    if(s?.left) {
                        s11.push(s.left);
                    }
                    if(s?.right) {
                        s11.push(s.right);
                    }
                    if(e?.left) {
                        s22.push(e.left);
                    }
                    if(e?.right) {
                        s22.push(e.right);
                    }
                }
                s1 = s11;
                s2 = s22;
            }
            if(res) return res;
        }
        return this.isSubtree(root.left, subRoot) || this.isSubtree(root.right, subRoot);
    }
}
