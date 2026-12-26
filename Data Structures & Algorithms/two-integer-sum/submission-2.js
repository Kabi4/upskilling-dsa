class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let i = -1;
        let j = -1;
        const map = {};
        nums.forEach((ele, k)=>{
            const toFind = target - ele;
            if (map[toFind] !== undefined) {
                j = map[toFind];
                i = k;
            }
            map[ele] = k;
        });
        return [j,i];
    }
}
