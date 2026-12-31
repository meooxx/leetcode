import { ListNode } from '../types.ts'

/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */
//      o e
// 			1 2  3  4   5 6   7
// odd:   1->3->5->7   o.next = o.next.next
// even:  2->4->6      e.next = e.next.next


function oddEvenList(head: ListNode | null): ListNode | null {
	if (head == null) return head
	let odd = head
	let even = head.next
	let evenHead = even
	while (even !== null && even.next !== null) {
		odd.next = odd.next!.next
		even.next = even.next.next
		odd = odd.next!
		even = even.next
	}
	odd.next = evenHead
	return head
};