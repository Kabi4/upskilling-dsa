/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let len = 0;
        let tail = head;
        while (tail) {
            tail=tail.next;
            len++;
        }
        let tgt = len-n;
        const dummy = {val: 0 , next: null};
        tail = head;
        let res = dummy;
        while (tgt >= 0) {
            if (tgt === 0) {
                tail = tail.next;      
            } else {
                res.next = tail;      
                res = res.next;
                tail = tail.next;     
            }
            tgt--;
        }
        res.next = tail;          
        return dummy.next;
    }
}
