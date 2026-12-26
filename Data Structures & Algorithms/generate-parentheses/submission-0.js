class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        const res = [];
        const buildParenThesis = (curr , oc, cc) => {
            if(curr.length === n * 2) {
                res.push(curr);
                return;
            }
            if(oc<n) {
                buildParenThesis(`${curr}(`,oc+1,cc);
            }
            if(cc<oc) {
                buildParenThesis(`${curr})`,oc,cc+1);
            }
        }
        buildParenThesis("(",1,0);

        return res;
    }
}
