class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const hm = {};
        const finalNumns = nums.sort((a, b) => a - b);
        let highestKey = 'a';
        const len = finalNumns.length -1;
        for (let i=len; i>=0; i--) {
            const m = finalNumns[i];
            if(!hm[m]) hm[m] = (hm[m+1] || 0) + 1;
            if(hm[m] > (hm[highestKey] || 0)) {
                highestKey = m;
            }
        }

        return highestKey === 'a' ? 0 : hm[highestKey];
    }
}
