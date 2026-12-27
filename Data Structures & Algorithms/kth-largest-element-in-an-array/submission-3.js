class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
   findKthLargest(nums, k) {
        const target = nums.length - k;
        let lo = 0, hi = nums.length - 1;
        const swap = (i, j) => [nums[i], nums[j]] = [nums[j], nums[i]];

        while (true) {
            const pivot = nums[lo + Math.floor(Math.random() * (hi - lo + 1))];
            let lt = lo, i = lo, gt = hi;

            while (i <= gt) {
                if (nums[i] < pivot) swap(lt++, i++);
                else if (nums[i] > pivot) swap(i, gt--);
                else i++;
            }

            if (target < lt) hi = lt - 1;
            else if (target > gt) lo = gt + 1;
            else return pivot;
        }
    }
}
