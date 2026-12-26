class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const hm = {};
        const res = {
            "": []
        };
        strs.forEach(str=>{
            if (str === "") {
                res[str].push(str);
                return; 
            }
            const unqiueCombo = str.split('').sort((a,b)=>a.charCodeAt() - b.charCodeAt()).join("");
            if(!res[unqiueCombo])  res[unqiueCombo] = [];
            res[unqiueCombo].push(str);
        })
        return Object.values(res).filter(ele=>ele.length);
    }
}
