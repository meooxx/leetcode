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

function isPalindrome(head: ListNode | null): boolean {
	if (head === null) return true
	let fast = head
	let slow = head
	while (fast.next != null && fast.next.next != null) {
		fast = fast.next.next
		slow = slow.next
	}
	let secondHalf = slow.next
	slow.next = null
	let cur = secondHalf
	while (cur != null && cur.next != null) {
		const next = cur.next
		cur.next = next.next
		next.next = secondHalf
		secondHalf = next

	}
	console.log(head, secondHalf)
	while (head != null && secondHalf != null) {
		if (head.val != secondHalf.val) {
			return false
		}
		head = head.next
		secondHalf = secondHalf.next
	}
	return true
};