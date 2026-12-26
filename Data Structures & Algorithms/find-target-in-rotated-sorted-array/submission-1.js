class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, t) {
        let a=0,b=nums.length-1;
        while(a<=b) {
            const mid = Math.floor((a+b)/2);
            const value = nums[mid];
            if(value===t) return mid;
[5,6,7,0,1,2,4]
            const s = nums[a];
            const e = nums[b];

            // If second half is sorted
            if(e>value){
                if (t<=e && t>=value){
                   a = mid+1; 
                } else {
                    b = mid - 1;
                }
            // First half is sorted
            } else {
                if(t<=value && t>=s) {
                    b = mid-1;
                }else {
                    a = mid + 1;
                }
            }
        }
        return -1;
    }
}
