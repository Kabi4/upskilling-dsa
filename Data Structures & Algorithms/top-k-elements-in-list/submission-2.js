class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
    const count = new Map();
    let maxFreq = 0;
    for (const n of nums) {
        const f = (count.get(n) || 0) + 1;
        count.set(n, f);
        if (f > maxFreq) maxFreq = f;
    }

    const buckets = new Array(maxFreq + 1);
    for (const [num, f] of count) {
        (buckets[f] ||= []).push(num);
    }

    const res = [];
    for (let f = maxFreq; f > 0 && res.length < k; f--) {
        const b = buckets[f];
        if (!b) continue;
        for (let i = 0; i < b.length && res.length < k; i++) res.push(b[i]);
    }
    return res;
}
}
