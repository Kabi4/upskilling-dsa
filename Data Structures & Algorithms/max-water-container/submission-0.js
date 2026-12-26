class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let res = 0;
        const len = heights.length;
        let start = 0;
        let end = len - 1;
        while (start<end) {
            const e = heights[end];
            const s = heights[start];
            const prod = (Math.min(e,s) * (end-start));
            if(e > s) {
                start++;
            } else {
                end--;
            }
            if(prod>res) {
                res = prod;
            }
        }
        return res;
    }
}
