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
     * @return {number[]}
     */
    rightSideView(root) {
        let queue = [root].filter(ele=>ele);
        const ress = [];

        while(queue.length) {
            const nextQueue = [];
            
            for ( let i =0 ; i<queue.length; i++) {
                const res = queue[i];
                if(i === 0) {
                    ress.push(res.val);
                }
                if(res.right)nextQueue.push(res.right);
                if(res.left)nextQueue.push(res.left);
            }

            queue = nextQueue;
        }

        return ress;
    }
}
