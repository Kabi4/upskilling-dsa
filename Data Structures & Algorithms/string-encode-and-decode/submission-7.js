
const   splitItem = "SECRET%ENV_KEY";
 const   noKeyFound = "NOKEY_%_FOOUND";
 const    skj = "NOBODYEVERY*YNSJDJ";
 const EMPTY_ITEM = "ASDASDAJSKDLASD";

class Solution {

    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        if(strs.length === 0) return noKeyFound;
        const newSTR = strs.map(ele=>{
            if(ele==="") return EMPTY_ITEM;
            const encodePivot = ele.split("");
            const res = encodePivot.map(ele=>ele.charCodeAt());
            return res.join(skj);
        })
        return newSTR.join(splitItem);
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if (str === noKeyFound) return [];
        const strs = str.split(splitItem);
        const res = strs.map(ele=>{
            if (ele === EMPTY_ITEM) return "";
            const r = ele.split(skj);
            return r.map(ele=>{
                return String.fromCharCode(parseInt(ele));
            }).join("")
        });
        return res;
    }
}
