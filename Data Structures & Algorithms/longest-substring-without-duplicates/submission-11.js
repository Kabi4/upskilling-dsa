class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(st) {
        let s = 0;
        let e = 0;
        if(st.length<2) return st.length;
        let len = 1;
        const m = {};
        while ( e < st.length) {
            const word = st[e];
            if (m[word] !== undefined) {
                s = Math.max(m[word]+1, s);
            }
            len = Math.max(len,((e - s) + 1));
            m[word] = e;
            e++;
        }
        return len;
    }
}
