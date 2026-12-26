class MinStack {
    stack = [];
    mins = [];
    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val);
        const curMin = this.mins.length ? Math.min(val,                     this.mins[this.mins.length - 1]) : val;
        this.mins.push(curMin);
    }

    /**
     * @return {void}
     */
    pop() {
         this.stack.pop();
        this.mins.pop();
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack[this.stack.length-1];
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.mins[this.mins.length - 1];
    }
}
