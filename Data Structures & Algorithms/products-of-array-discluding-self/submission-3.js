class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
    
        let zeroCounts = 0;

        const product = nums.reduce((prev, curr, currIdx)=> {
            if(curr === 0){
                zeroCounts++;
            }
            return prev * (curr ? curr : 1);
        },1);
    
        if(zeroCounts > 1) return nums.map(()=>0);
        
        const results = nums.map((ele)=>{
            if (zeroCounts > 0) {
                if(ele===0) {
                    return product;
                }
                return 0;
            }
            return product/ele;
        })
   
        return results;
    }
}
