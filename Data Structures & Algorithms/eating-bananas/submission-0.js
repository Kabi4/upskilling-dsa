class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        if(piles.length>h) return -1;
        let fastestSpeed = piles.reduce((prev,curr)=>prev>curr?prev:curr, 0);

        let lowerSpeed = 0;
        let upperBound = fastestSpeed;

        while(lowerSpeed<=upperBound) {
            let currSpeed = Math.floor((upperBound + lowerSpeed)/2)
            const canEatIn = piles.reduce((prev,curr)=>Math.ceil(curr/currSpeed)+prev,0);
            if(canEatIn<=h){
                fastestSpeed = currSpeed;
                upperBound = currSpeed - 1;
            } else {
                lowerSpeed = currSpeed+1;
            }
        }

        return fastestSpeed;
    }
}
