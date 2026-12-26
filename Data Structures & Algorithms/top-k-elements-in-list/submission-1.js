class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
    const count = new Map();
    for (const n of nums) count.set(n, (count.get(n) || 0) + 1);

    // buckets[f] = numbers that appear f times
    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, freq] of count) buckets[freq].push(num);

    const res = [];
    for (let f = buckets.length - 1; f >= 0 && res.length < k; f--) {
        for (const num of buckets[f]) {
            res.push(num);
            if (res.length === k) break;
        }
    }
    return res;
}
}
