class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        const dq = new Array(nums.length);
        const res = [];
        let head = 0;
        let tail = 0;

        for (let i = 0; i<nums.length; i++) {
            while(tail > head && (nums[dq[tail-1]] <= nums[i])) {
                tail--;
            }
            dq[tail++] = i;
            if (dq[head] <= i - k) head++;
            if(i >= k-1) {
                res.push(nums[dq[head]]);
            }
        }

        return res;
    }
}
