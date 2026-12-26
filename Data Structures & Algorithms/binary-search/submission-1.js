class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let strt = 0;
        let end = nums.length - 1;
        let idx = -1;
        let cnt = 0;
        while(end-strt >= 0 && idx === -1 && cnt<10) {
            cnt++;
            let point = Math.floor((end + strt)/2);
            const num = nums[point];
            console.log("NUMBS", num , end, strt)
            if (num === target) {
                idx = point;
            } else if (num > target) {
                end = point - 1;
            } else {
                strt = point + 1;
            }
        }
        return idx;
    }
}
