class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let a=0,b=nums.length-1;
        let res = Math.min(nums[a], nums[b]);
        while(a<=b) {
            let mid  = Math.floor((a+b)/2);
            const val = nums[mid];
            res = Math.min(res,val);
            console.log("BEFORE", b,a);

            if(nums[b] > nums[mid-1]) {
                b = mid-1;
                if(nums[b])res = Math.min(res,nums[b]);
            } else {
                a = mid+1;
                if(nums[a])res = Math.min(res,nums[a]);
            }
            console.log(b,a);
        }
        return res;
    }
}
