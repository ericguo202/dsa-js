import SinglyLinkedList from "./SinglyLinkedList.js";

// client for SinglyLinkedList
const sll = new SinglyLinkedList();

sll.push(1).push(2).push(3).push(4).push(5); // 1->2->3->4->5
const five = sll.pop(); // 1->2->3->4
sll.unshift(five.val); // 5->1->2->3->4
sll.unshift(6); // 6->5->1->2->3->4
console.log(sll.get(2)); // 1
sll.set(2, 2); // 6->5->2->2->3->4
sll.insert(2, 1); // 6->5->1->2->2->3->4
sll.remove(4); // 6->5->1->2->3->4
sll.reverse(); // 4->3->2->1->5->6
sll.rotate(-1); // 6->4->3->2->1->5

sll.print();


