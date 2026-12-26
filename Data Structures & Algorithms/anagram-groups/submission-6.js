class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = new Map();
        for(let i = 0; i < strs.length; i++) {
            const sortedStr = strs[i].split("").sort().join("");
            if(map.has(sortedStr)) {
                map.set(sortedStr, [...map.get(sortedStr), strs[i]])
            } else {
                map.set(sortedStr, [strs[i]]);
            }
        }
        return [...map.values()];
    }
}
