class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const nap = {};
        nums.forEach((i)=>{
            if(nap[i] === undefined) nap[i] = 0;
            nap[i] += 1;
        });

        if (k===0) return [];
        const mapFreq = {};
        Object.keys(nap).forEach(i=>{
            const freq = nap[i];
            if (mapFreq[freq] === undefined) mapFreq[freq] = [];
            mapFreq[freq].push(i);
        });
        const res = [];
        const mapFreqArr = Object.keys(mapFreq);

        let start = mapFreqArr.length - 1;
        while(res.length < k && start >= 0) {
            const arr = mapFreq[mapFreqArr[start]];
            arr?.forEach(m=>{
                res.push(m);
            })
            start = start - 1;
        }
        return res;
    }
}
