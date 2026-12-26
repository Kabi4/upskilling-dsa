class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let res = false;
        if (s2.length < s1.length) return res;

        const freqArray = new Array(26).fill(0);
        let freqArray2 = new Array(26).fill(0);

        for (let i = 0; i < s1.length; i++) {
            const ch = s1[i];
            const ch2 = s2[i];
            freqArray[ch.charCodeAt() - 97]++;
            freqArray2[ch2.charCodeAt() - 97]++;
        };

        const isSame = () => {
            res = res || freqArray.every((v,i)=>v===freqArray2[i]);
        };

        isSame();

        for (let i = s1.length; i < (s2.length); i++) {
            const ch1 = s2[i-s1.length].charCodeAt()-97;
            const ch2 = s2[i].charCodeAt()-97;
            freqArray2[ch1]--;
            freqArray2[ch2]++;
            isSame();
        }

        return res;
    }
}
