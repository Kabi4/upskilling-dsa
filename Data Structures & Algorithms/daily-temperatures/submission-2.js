class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const highStack = [];

        const res = new Array(temperatures.length).fill(0);

        temperatures.forEach((ele,i)=>{
            while(highStack.length && temperatures[highStack[highStack.length-1]] < ele){
                const e = highStack.pop();
                res[e] = (i-e);
            }
            highStack.push(i);
        })
        return res;
    }
}
