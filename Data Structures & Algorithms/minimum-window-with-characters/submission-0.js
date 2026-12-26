class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        const need = new Array(128).fill(0);
        const window = new Array(128).fill(0); 
        let required = 0;
        for (let i = 0; i < t.length; i++) {
            if (need[t.charCodeAt(i)]++ === 0) required++;
        }

        let formed = 0, left = 0;
        let bestLen = Infinity, bestStart = 0;

        for (let right = 0; right < s.length; right++) {
            const c = s.charCodeAt(right);
            window[c]++;
            if (need[c] > 0 && window[c] === need[c]) formed++;

            while (formed === required) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                const l = s.charCodeAt(left);
                window[l]--;
                if (need[l] > 0 && window[l] < need[l]) formed--;
                left++;
            }
        }

        return bestLen === Infinity ? "" : s.substr(bestStart, bestLen);
    }
}
