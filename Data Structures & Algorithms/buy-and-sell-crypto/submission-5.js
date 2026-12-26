class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let s = 0;
        let e = 0;
        let profit = 0;
        while (e < prices.length) {
            if (prices[e] <= prices[s]) {
                s = e;
            }
            console.log(`BUY AT ${prices[s]}. Sell AT ${prices[e]}`)
            const newP = prices[e] - prices[s];
            if (newP > profit) {
                profit = newP;
            }
            e++;
        }

        if (profit>0) return profit;
        return 0;
    }
}
