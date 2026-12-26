class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        const lenNeed = t.length;
        const lenHave = s.length;

        if(lenNeed>lenHave) return "";

        const arrayNeed = new Array(128).fill(0);
        const arrayHave = new Array(128).fill(0);
        let req = 0;

        for (let i = 0; i<lenNeed; i++) {
            const chCode = t.charCodeAt(i);
            if(arrayNeed[chCode]++ === 0) req++;
            
        };

        let bestLength = Infinity;
        let bestStart = 0;
        let haveLength = 0;
        let left = 0;
        for (let bestEnd = 0; bestEnd < lenHave; bestEnd++) {
            const chCode = s.charCodeAt(bestEnd);
            arrayHave[chCode]++;
            if (arrayNeed[chCode] && arrayNeed[chCode]===arrayHave[chCode]) {
                haveLength++;
            }

            while (haveLength === req){
                if (bestEnd - left + 1 < bestLength) {
                    bestLength = bestEnd - left + 1;
                    bestStart = left;
                }
                const chCodeInner = s.charCodeAt(left);
                arrayHave[chCodeInner]--;
                if (arrayNeed[chCodeInner] && (arrayHave[chCodeInner] < arrayNeed[chCodeInner])){
                     haveLength--;
                }
                left++;
            }
        }

        return bestLength === Infinity ? "" : s.substr(bestStart,bestLength);
    }
}
