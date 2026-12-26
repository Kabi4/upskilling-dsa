class Solution {
    reorderList(head) {
        if (!head || !head.next) return;

        // 1. Find middle: slow stops at the end of the first half
        let slow = head, fast = head;
        while (fast.next && fast.next.next) {
            slow = slow.next;
            fast = fast.next.next;
        }

        // 2. Cut, then reverse the second half (your prepend idea, real nodes)
        let curr = slow.next;
        slow.next = null;            // first half ends here
        let l2 = null;
        while (curr) {
            const next = curr.next;  // save the way forward
            curr.next = l2;          // prepend this node to l2
            l2 = curr;
            curr = next;
        }

        // 3. Weave (your chance loop)
        let l1 = head;
        const d = { val: null, next: null };
        let res = d;
        let chance = 0;
        while (l1 && l2) {
            if (chance % 2 === 0) {
                res.next = l1;
                l1 = l1.next;
            } else {
                res.next = l2;
                l2 = l2.next;
            }
            res = res.next;
            chance++;
        }
        res.next = l1 || l2;         // leftover middle node (odd length) or null
        return res;
    }
}