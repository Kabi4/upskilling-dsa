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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        const dumy = {val: 0, next: null};
        let resNode = dumy;
        while(list1&&list2) {
            if (list1.val < list2.val) {
                resNode.next = list1;
                list1 = list1.next;
            } else {
                resNode.next = list2;
                list2 = list2.next;
            }
            resNode = resNode.next
        }
        if (list1) {
            resNode.next = list1;
        } else {
            resNode.next = list2;
        }
        return dumy.next;
    }
}
