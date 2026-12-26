class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const res = new Map();
        strs.forEach(str=>{
            const unqiueCombo = str.split('').sort().join("");
            if(!res.has(unqiueCombo)) res.set(unqiueCombo, []);
            res.set(unqiueCombo, [...res.get(unqiueCombo), str]);
        });
        return [...res.values()];
    }
}
