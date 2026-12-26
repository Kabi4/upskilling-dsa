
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
    return strs.map(s => s.length + "#" + s).join("");
}

decode(str) {
    const res = [];
    let i = 0;
    while (i < str.length) {
        const hash = str.indexOf("#", i);
        const len = parseInt(str.slice(i, hash), 10);
        res.push(str.slice(hash + 1, hash + 1 + len));
        i = hash + 1 + len;
    }
    return res;
}
}
