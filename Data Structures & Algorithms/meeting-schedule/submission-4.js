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
     * @return {boolean}
     */
    canAttendMeetings(intervals) {
        intervals = intervals.sort((a,b)=>b.start<a.start?1:-1);
        let end = -1;
        
        let i = 0;
        while(i<intervals.length){
            const {start: s, end: e} = intervals[i];
            if(s<end){
                return false;
            }
            end = e;
            i++;
        }
        return true;

    }
}
