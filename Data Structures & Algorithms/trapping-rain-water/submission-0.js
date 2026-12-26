class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let totalWaterHold = 0;
        const totalLengthArray = height.length;

        const maxLeft = [0];
        const maxRight = [0];
        let ml = 0;
        let mr = 0;

        let s = 1;
        let e = totalLengthArray - 2;

        while (e >= 0 && s <= (totalLengthArray-1)) {
            ml = Math.max(ml,height[s-1]);
            mr = Math.max(mr,height[e+1]);
            maxLeft.push(ml);
            maxRight.push(mr);
            e--;
            s++;
        }


        for (let i = 1; i < totalLengthArray - 1; i++) {
            const li = maxLeft[i];
            const ri = maxRight[totalLengthArray - i - 1];
            totalWaterHold += Math.max(0,Math.min(li,ri) - height[i]);
        }

        return totalWaterHold;
    }
}
