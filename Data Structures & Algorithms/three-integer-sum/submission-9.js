class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
    nums.sort((a, b) => a - b);
    const res = [];

    for (let k = 0; k < nums.length - 2; k++) {
        if (nums[k] > 0) break;                          // smallest is positive, so no sum can be 0
        if (k > 0 && nums[k] === nums[k - 1]) continue;  // same first number as before, skip

        let i = k + 1, j = nums.length - 1;
        while (i < j) {
            const sum = nums[k] + nums[i] + nums[j];
            if (sum < 0) i++;
            else if (sum > 0) j--;
            else {
                res.push([nums[k], nums[i], nums[j]]);
                i++; j--;
                while (i < j && nums[i] === nums[i - 1]) i++;  // skip repeated second number
                while (i < j && nums[j] === nums[j + 1]) j--;  // skip repeated third number
            }
        }
    }
    return res;
}
}
