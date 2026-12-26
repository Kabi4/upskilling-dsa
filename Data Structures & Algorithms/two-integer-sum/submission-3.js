class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = new Map();
        for (let k = 0; k < nums.length; k++) {
            const toFind = target - nums[k];
            if (map.has(toFind)) return [map.get(toFind), k];
            map.set(nums[k], k);
        }
        return [];
    }
}
