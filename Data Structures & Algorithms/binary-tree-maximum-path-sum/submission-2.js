class Solution {

    max = -Infinity;

    dfs(root){
        if(!root) return 0;
        const rootVal = root.val;

        const leftMaxPath = this.dfs(root.left);
        const rightMaxPath = this.dfs(root.right);

        const leftGain = Math.max(leftMaxPath, 0);
        const rightGain = Math.max(rightMaxPath, 0);

        const maxPath = rootVal + Math.max(leftGain, rightGain);
        const throughRoot = rootVal + leftGain + rightGain;
        if (throughRoot > this.max) {
            this.max = throughRoot;
        }
        return maxPath;
    }

    maxPathSum(root) {
        this.dfs(root);
        return this.max;
    }
}