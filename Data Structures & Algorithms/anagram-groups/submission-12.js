class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
    const res = new Map();
    for (const str of strs) {
        const key = str.split('').sort().join('');
        if (!res.has(key)) res.set(key, []);
        res.get(key).push(str);
    }
    return [...res.values()];
}
}
