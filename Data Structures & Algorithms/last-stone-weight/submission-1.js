class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        const maxVal = stones.reduce((prev,curr)=> Math.max(prev,curr),0)
        const bucket = new Array(maxVal+1).fill(0);

        for (let stone of stones) {
            bucket[stone]++;
        }

        let firstVal = maxVal,seconVal = maxVal;
        while(firstVal > 0) {
            if(bucket[firstVal]%2 === 0) {
                firstVal--;
                continue;
            }

            let j = Math.min(firstVal-1,seconVal);
            while(j>0 && bucket[j] === 0) {
                j--;
            }

            if (j === 0) {
                return firstVal;
            }

            seconVal = j;
            bucket[firstVal]--;
            bucket[seconVal]--;
            bucket[firstVal - seconVal]++;
            firstVal = Math.max(firstVal - seconVal, seconVal);
        }

        return firstVal;
    }
}
