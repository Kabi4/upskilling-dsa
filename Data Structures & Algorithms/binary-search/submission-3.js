class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let strt = 0;
        let end = nums.length - 1;
        while(end-strt >= 0) {
            let point = Math.floor((end + strt)/2);
            const num = nums[point];
            if (num === target) {
                return point;
            } else if (num > target) {
                end = point - 1;
            } else {
                strt = point + 1;
            }
        }
        return -1;
    }
}
