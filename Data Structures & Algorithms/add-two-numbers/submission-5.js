class Solution {
    addTwoNumbers(l1, l2) {
        const dummy = new ListNode(0);
        let tail = dummy;
        let carry = 0;

        while (l1 || l2 || carry) {
            const total = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;
            carry = Math.floor(total / 10);
            tail.next = new ListNode(total % 10);
            tail = tail.next;

            if (l1) l1 = l1.next;
            if (l2) l2 = l2.next;
        }
        return dummy.next;
    }
}