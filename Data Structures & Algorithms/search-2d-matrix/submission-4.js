class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let tgtMatrix = -1;
        const totalMetrics = matrix.length;
        let a=0, b=totalMetrics-1;
        while((a<=b) && b <= (totalMetrics-1)) {
            const mid = Math.floor((a+b)/2);

            const mtx = matrix[mid];
            console.log("TRUE x",a,b);
            const MS = mtx[0];
            const ME = mtx[mtx.length-1];

            if(MS===target || ME === target) return true;

            if(MS<target && ME>target) {
                tgtMatrix = mid;
                break;
            }

            if (MS>target) {
                b = mid-1;
            } else {
                a = mid+1;
            }
        }

        if(tgtMatrix===-1 || tgtMatrix > totalMetrics-1) return false;
        const mtx = matrix[tgtMatrix];
        a=0,b=mtx.length-1;
        while((a<=b)) {
            const mid = Math.floor((a+b)/2);
            const curr = mtx[mid];
            console.log("TRUE",a,b,curr);

            if(curr === target) return true;

            if (curr>target) {
                b = mid-1;
            } else {
                a = mid+1;
            }
        }

        return false;
    }
}
