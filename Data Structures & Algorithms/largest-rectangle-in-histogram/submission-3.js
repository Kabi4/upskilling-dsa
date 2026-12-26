class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {
        const index = [];
        const hts = [];

        let start = 0;
        let tail = 0;

        let area = 0;

        heights.forEach((height,idx)=>{
            let currIdx = idx;
            while(height<hts[start + tail - 1] && (tail-start > 0)) {
                const lastHeight = hts.pop();
                const i = index.pop();
                const tempArea = lastHeight * (idx-i);
                area = Math.max(tempArea, area);
                currIdx = i;
                tail--;
            }
            if (height>=hts[start + tail - 1] || (tail-start === 0)) {
                index.push(currIdx);
                hts.push(height);
                tail++;
            }
        })

        while(hts.length) {
            const lastHeight = hts.pop();
            const i = index.pop();
            const tempArea = lastHeight * (heights.length-i);
            area = Math.max(tempArea, area);
            tail--;
        }

        return area;
    }
}
