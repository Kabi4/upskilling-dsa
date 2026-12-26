class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const idx = position.map((_, i) => i).sort((a, b) => position[b] - position[a]);
        let fleets = 0, lastTime = 0;
        for (const i of idx) {
            const time = (target - position[i]) / speed[i];
            if (time > lastTime) {   // slower than the fleet ahead, so it can't catch up
                fleets++;
                lastTime = time;
            }
        }
    return fleets;
}
}
