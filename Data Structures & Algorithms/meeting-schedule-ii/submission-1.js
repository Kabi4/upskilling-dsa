/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @return {number}
     */
    minMeetingRooms(intervals) {
        const heap = new PriorityQueue((a, b) => a.end - b.end);
        intervals = intervals.sort((a,b)=>a.start-b.start);
        let i = 0;
        while(i<intervals.length){
            const top = heap.front();
            const curr = intervals[i];
            if(top && curr.start>=top.end){
                heap.dequeue();
            }
            heap.enqueue(curr);
            i++;
        }
        return heap.size();
    }
}
