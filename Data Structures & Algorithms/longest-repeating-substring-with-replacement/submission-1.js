class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(str, k) {
        const freqSeen = {};
        let s = 0;
        let e = 0;
        let maxFreq = 0;
        let best = 0;
        while (e<str.length) {
            const ch = str[e];
            const strCh = str[s];
            if(!freqSeen[ch]) freqSeen[ch] = 0;
            freqSeen[ch]++;

            maxFreq = Math.max(maxFreq, freqSeen[ch]);

            if (((e-s) + 1) - (maxFreq) > k) {
                s++;
                freqSeen[strCh]--;
            }
            
            best = Math.max(best, ((e-s) + 1));
            e++;
        };

        return best;
    }
}
