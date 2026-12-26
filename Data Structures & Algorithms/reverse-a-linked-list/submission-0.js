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
     * @return {ListNode}
     */
    reverseList(head) {
        let dummy = null;
        while(head) {
            dummy = {
                val: head.val,
                next: dummy
            }
            head = head.next;
        }
        return dummy;
    }
}
