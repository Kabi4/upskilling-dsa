class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let curr = parseInt(tokens[0]);
        const lastElementToInteract = [];
        let pointer = 0;
        while(pointer < tokens.length) {
            const action = tokens[pointer];
            pointer++;
            if (!isNaN(action)) {
                const val = parseInt(action);
                lastElementToInteract.push(val);
                continue;
            }
            const firstEle = lastElementToInteract.pop();
            const secondEle = lastElementToInteract.pop();
            let res = 0;
            switch(action){
                case '*':
                    res = firstEle * secondEle;
                    lastElementToInteract.push(res);
                    continue;
                case "/":
                    res = Math.trunc(secondEle/firstEle);
                    lastElementToInteract.push(res);
                    continue;
                case "+":
                    res = secondEle + firstEle;
                    lastElementToInteract.push(res);
                    continue;
                case "-":
                    res = secondEle - firstEle;
                    lastElementToInteract.push(res);
                    continue;
                default:
                    continue;
            }
        }
        return lastElementToInteract[0];
    }
}
