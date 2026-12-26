class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const map = {};
        let yes = false;
        nums.forEach((ele)=>{
            if (!map[ele]) {
                map[ele] = 1;
            } else { 
                map[ele] += 1;
                yes = true;
            }
        });
        return yes;
    }
}
