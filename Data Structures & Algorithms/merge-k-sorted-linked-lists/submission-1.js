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
     * @param {ListNode[]} lists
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

    mergeKLists(lists) {
    if (!lists || lists.length === 0) return null;

    let current = lists.slice();

    while (current.length > 1) {
        const next = [];
        for (let i = 0; i < current.length; i += 2) {
            if (i + 1 < current.length) {
                next.push(this.mergeTwoLists(current[i], current[i + 1]));
            } else {
                next.push(current[i]);
            }
        }
        current = next;
    }

    return current[0];
}
}
