class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const res = {
        
        };
        strs.forEach(str=>{
               const unqiueCombo = str.split('').sort((a,b)=>a.charCodeAt() - b.charCodeAt()).join("");
               if(!res[unqiueCombo])  res[unqiueCombo] = [];
            if (str === "") {
                res[str].push(str);
                return; 
            }
         
         
            res[unqiueCombo].push(str);
        })
        return Object.values(res);
    }
}
