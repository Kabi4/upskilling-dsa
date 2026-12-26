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
     * @return {number[][]}
     */
    levelOrder(root) {
        let queue = [root].filter(ele=>ele);
        const ress = [];

        while(queue.length) {
            const nextQueue = [];
            const t = [];
            
            for ( let i =0 ; i<queue.length; i++) {
                const res = queue[i];
                t.push(res.val);
                if(res.left)nextQueue.push(res.left);
                if(res.right)nextQueue.push(res.right);
            }
            ress.push(t);
            queue = nextQueue;
        }

        return ress;
    }
}
