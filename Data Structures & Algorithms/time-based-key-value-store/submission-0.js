class TimeMap {
    constructor() {
        this.store = new Map();
    }

    set(key, value, timestamp) {
        if (!this.store.has(key)) this.store.set(key, []);
        this.store.get(key).push([timestamp, value]);
    }

    get(key, timestamp) {
        const arr = this.store.get(key);
        if (!arr) return "";

        let lo = 0, hi = arr.length - 1, ans = "";
        while (lo <= hi) {
            const mid = lo + Math.floor((hi - lo) / 2);
            if (arr[mid][0] <= timestamp) {
                ans = arr[mid][1];
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}