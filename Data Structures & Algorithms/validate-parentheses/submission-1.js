class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
    if (s.length % 2 === 1) return false;
    const pairs = { ')': '(', ']': '[', '}': '{' };
    const stack = [];

    for (const ch of s) {
        if (ch in pairs) {
            if (stack.pop() !== pairs[ch]) return false;
        } else {
            stack.push(ch);
        }
    }
    return stack.length === 0;
}
}
