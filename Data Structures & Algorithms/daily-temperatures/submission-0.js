class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const minPosition = [];
        const res = new Array(temperatures.length).fill(0);
        temperatures.forEach((_, i)=>{
            while (minPosition.length && temperatures[i] > temperatures[minPosition[minPosition.length-1]]) {
                const r = minPosition.pop(minPosition.length-1);
                res[r] = ((i-r));
            }
            minPosition.push(i);
        })
        return res;
    }
}
