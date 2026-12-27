class Solution {

    getValue = (ch) => ch.charCodeAt(0) - "A".charCodeAt(0);
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks, n) {

        let t = 0;
        let max = -1;
        const count = new Array(26).fill(0);
        
        tasks.forEach(ch=>{
            const idx = this.getValue(ch);
            count[idx]++;
        });

        count.forEach(c=>{
            if(max<c) {
                max=c;
                t=1;
            } else if(max===c) {
                t++;
            }
        })
        return Math.max(tasks.length, (max - 1) * (n + 1) + t);
    }
}
