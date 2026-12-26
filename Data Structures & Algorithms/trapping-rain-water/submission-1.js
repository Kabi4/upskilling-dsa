class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let total = 0
        let left = 0
        let right = height.length -1
        let leftMax = height[left]
        let rightMax = height[right]

        while(left < right){
           if(leftMax <= rightMax){
                left+=1
                if(height[left] >= leftMax){
                    leftMax = height[left]
                } else {
                    total += leftMax - height[left]
                }
           } else {
                right -=1
                if(height[right] >= rightMax){
                    rightMax = height[right]
                } else {
                    total += rightMax - height[right]
                }
           }
        }

        return total
    }
}
