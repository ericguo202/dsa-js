import Node from "./Node.js";

class SinglyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
   
    // adds a Node at the end of the list
    push(val) {
        const newNode = new Node(val);
        if (!this.head) {
            this.head = newNode;
        }
        else {
            this.tail.next = newNode;
        }
        this.tail = newNode;
        this.length++;
        return this;
    }

    // removes the Node at the end of the list
    pop() {
        if (!this.head) return undefined;
        if (this.length === 1) {
            const popped = this.tail;
            this.head = null;
            this.tail = null;
            this.length = 0;
            return popped;
        }
        let current = this.head;
        let newTail;
        while (current.next) {
            newTail = current;
            current = current.next;
        }
        newTail.next = null;
        this.tail = newTail;
        this.length--;
        return current;
    }

    // adds a node to the beginning of the list
    unshift(val) {
        const newNode = new Node(val);
        if (!this.tail) { // list is currently empty
            this.tail = newNode;
        }
        else {
            newNode.next = this.head;
        }
        this.head = newNode;
        this.length++;
        return this;
    }

    // removes the node at the beginning of this list
    shift() {
        if (!this.length) return undefined; // if list already empty
        const removed = this.head;
        this.head = removed.next;
        this.length--;
        if (this.length === 0) {
            this.tail = null; // to prevent references to the removed node
        }
        return removed;
    }
    
    // gets the element at a specified index
    get(index) {
        if (index < 0 || index >= this.length) {
            return null;
        }
        let current = this.head;
        for (let i = 0; i < index; i++) {
            current = current.next;
        }
        return current;
    }

    // sets the element at a specific index
    // returns true if successful and false if unsuccessful
    set(index, value) {
        const element = this.get(index);
        if (element) {
            element.val = value;
            return true;
        }
        return false;
    }

    // inserts an element at a specific index
    // returns true if successful and false if unsuccessful
    insert(index, value) {
        if (index < 0 || index > this.length) {
            return false;
        }
        if (index === 0) {
            return !!this.unshift(val);
        }
        if (index === this.length) {
            return !!this.push(val);
        }
        // in middle of list
        const newNode = new Node(value);
        const prev = this.get(index - 1);
        newNode.next = prev.next;
        prev.next = newNode;
        this.length++;
        return true;
    }

    // removes an element at a specific index
    remove(index) {
        if (index < 0 || index >= this.length) {
            return undefined;
        }
        if (index === 0) {
            return this.shift();
        }
        if (index === this.length - 1) {
            return this.pop();
        }
        const prev = this.get(index - 1);
        const removed = prev.next;
        prev.next = removed.next;
        this.length--;
        return removed;
    }

    // reverses the list in place
    reverse() {
        if (this.length <= 1) return this;
        let prev = null;
        let current = this.head;
        let next;
        this.head = this.tail;
        this.tail = current;
        for (let i = 0; i < this.length; i++) {
            next = current.next; // storing next
            current.next = prev; // reversing order
            // moving up one element
            prev = current;
            current = next; 
        }
    }

    // rotates the list by a given integer k (positive or negative)
    // For example, rotating 1, 2, 3, 4, 5 by 1 will result in 2, 3, 4, 5, 1
    // Rotating 1, 2, 3, 4, 5 by -2 will result in 4, 5, 1, 2, 3
    rotate(k) {
        if (this.length <= 1) return;

        // normalize k
        k = k % this.length;
        if (k < 0) k += this.length; // treat everything as positive shift

        for (let i = 0; i < k; i++) {
            // move head over to tail
            this.tail.next = this.head; 
            this.tail = this.head; 
            this.head = this.head.next; // shift head over
            this.tail.next = null; // cement new tail as a tail
        }
    }

    // printing all of the elements in order
    print() {
        console.log("The length of the list is: ", this.length);
        console.log("Head: ", this.head);
        console.log("Tail: ", this.tail);
        console.log("Elements in order:");
        const arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.val);
            current = current.next;
        }
        console.log(arr);
    }
} 

export default SinglyLinkedList