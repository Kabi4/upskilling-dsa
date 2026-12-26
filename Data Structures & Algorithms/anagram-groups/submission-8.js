class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const res = {};
        strs.forEach(str=>{
            const unqiueCombo = str.split('').sort().join("");
            if(!res[unqiueCombo]) res[unqiueCombo] = [];
            res[unqiueCombo].push(str);
        });
        return Object.values(res);
    }
}
