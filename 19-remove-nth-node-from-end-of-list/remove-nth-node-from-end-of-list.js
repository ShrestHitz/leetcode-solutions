/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function(head, n) {
    //add centinel node at start
    let sentinel = new ListNode();
    sentinel.next = head;
    //move my 1st pointer ahead by n
    let first = sentinel;
    for(let i=0; i < n; i++){
        first = first.next;
    }
    //move both pointer until first pointer reaches the last node
    let second = sentinel;
    while(first.next){
        second = second.next;
        first = first.next;
    }
    //just delete second.next
    second.next = second.next.next;
    return sentinel.next;
};