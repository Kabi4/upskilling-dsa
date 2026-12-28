class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        if (intervals.length === 0) return [];

        intervals.sort((a, b) => a[0] - b[0]);          

        const result = [intervals[0]];

        for (let i = 1; i < intervals.length; i++) {
            const last = result[result.length - 1];
            const [start, end] = intervals[i];

            if (last[1] >= start) {
                last[1] = Math.max(last[1], end);       
            } else {
                result.push(intervals[i]);              
            }
        }
        return result;
    }
}