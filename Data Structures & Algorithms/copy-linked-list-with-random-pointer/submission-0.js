class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        if (!head) return null;

        const map = new Map();

        // pass 1: create copies (values only)
        let cur = head;
        while (cur) {
            map.set(cur, new Node(cur.val));
            cur = cur.next;
        }

        // pass 2: wire next and random using the copies
        cur = head;
        while (cur) {
            const copy = map.get(cur);
            copy.next = cur.next ? map.get(cur.next) : null;
            copy.random = cur.random ? map.get(cur.random) : null;
            cur = cur.next;
        }

        return map.get(head);
    }
}