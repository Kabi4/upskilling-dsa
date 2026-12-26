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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder) {
        const root = new TreeNode(null);
        const inOrderIndex = {};

        inorder.forEach((ele,i)=>{
            inOrderIndex[ele] = i;
        });

        const stack = [];

        preorder.forEach((ele)=>{
            if(!stack.length) {
                root.val = ele;
                stack.push(root);
            } else {
                const idx = inOrderIndex[ele];
                const node = new TreeNode(ele);
                let sV = stack[stack.length-1];
                let rootIdx = inOrderIndex[sV.val];
                if( idx < rootIdx) {
                    sV.left = node;
                    stack.push(node);
                } else {
                    let lastPopped = null;
                    while(idx>rootIdx) {
                        lastPopped = stack.pop();
                        if(stack.length===0) break;
                        sV = stack[stack.length-1];
                        rootIdx = inOrderIndex[sV.val];
                    }
                    lastPopped.right = node;
                    stack.push(node);
                }
            }
        })
       
        return root;
    }
}
