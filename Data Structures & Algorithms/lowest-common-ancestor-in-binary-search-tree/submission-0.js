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

    dfs(root, p, h=0, stack = []) {
        if(!root) return [stack, 0, 0];
        stack.push(root);
        if(root.val === p) return [stack, 1, h] 
        const left = this.dfs(root.left, p, h+1, stack);
        if(left[1] === 1) {
            return left;
        }
        const right = this.dfs(root.right, p, h+1, stack);
        if(right[1]===1) return right;
        stack.pop();
        return [stack,0,h];
    }

    /**
     * @param {TreeNode} root
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, p, q) {
        const s1 = this.dfs(root,p.val)[0];
        const s2 = this.dfs(root,q.val)[0];
        let commonNode = {val: null, left: null, right: null}
        
        const l = s1.length;
        const n = s2.length;

        const len = Math.min(l,n);

        for(let i = 0; i<len ; i++){
            const f = s1[i];
            const s = s2[i];

            if(f.val === s.val) {
                commonNode = f;
            } else {
                i = len;
            }
        }

        return commonNode;
    }
}
