class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    
    isPalindrome(str) {
        let s = 0;
        let e = str.length - 1;

        const isAlphaNumeric = (s) => {
            const code = s.charCodeAt();
            const isDigit = code >= 48 && code <= 57;      // 0-9
            const isUpper = code >= 65 && code <= 90;      // A-Z
            const isLower = code >= 97 && code <= 122;     // a-z
            return isDigit || isUpper || isLower;
        }

        let res = true;

        while (e>s) {
            while (!isAlphaNumeric(str[s])) {
                s++;
                  if(e<s) {
                    break;
                }
            }
            while (!isAlphaNumeric(str[e])) {
                e--;
                  if(e<s) {
                break;
            }
            }
            if(e<s) {
                break;
            }
            const first = str[s].toLocaleLowerCase();
            const second = str[e].toLocaleLowerCase();
            console.log(first,second);
            if (first !== second) {
                res = false;
                break;
            }
            e--;
            s++;
        }

        return res;
    }
}
