/*
 Fill in the appendToHead() function that takes in a node and adds it to the start of the list
(note: the order you move the pointers around matters. Head should only move to a node once that node is connected to the rest of the list, or else you will lose the list!)

Add two new functions to last week’s file:
printList() that prints every item in the list from the head to the tail
iterateListWithTwoPointers() that uses two pointers ‘curr’ and ‘prev’ and brings those two pointers through every item in the list

*/

/* Node Implementation, to be used in the linked list */
// Input: a value, and a pointer for where the node points to. Default is null
class LinkListNode {
  value: number;
  next: LinkListNode | null;

  constructor(value: number, next: LinkListNode | null = null) {
    this.value = value;
    this.next = next;
  }
}

/*
 Linked List Implementation


   Abstract Data Type
  
   - Do not have indexes
   - Connected via nodes with a next pointer
   - Random access is not allowed (no index)
   - Less memory wasted by allocating and deallocating space (unlike array)
   - Accessing element => O(n)
   - Insert/Remove from beginning (head node) => O(1)
   - Insert/Remove from anywhere else => O(n)
*/

class LinkedList {
  head: LinkListNode | null;
  size: number;

  constructor() {
    this.head = null; // points to a Node object, initially is empty/null
    this.size = 0; // initially size of list is 0
  }

  printList() {
    // your work here
    // create a curr pointer, iterate through list and print out the value at each node

    let curr = this.head;

    while (curr) {
      console.log(curr.value);
      curr = curr.next;
    }
  }

  /*
    Add a node to List as new Head


    -  Creates a new node using the value passed
    -  Set next property of new node to the current head.
    -  Set head to the new node.
    -  Edge case: List has a single node, node becomes tail.
    -  Increment size by 1


    BigO: O(1)
 */
  appendToHead(value: number) {
    // your work here
    // create a node whose value is `value`
    // add it to the head of the list
    /* (note: the order you move the pointers around matters. Head should only move to a node once that node is connected to the rest of the list, or else you will lose the list!)*/

    const newNode = new LinkListNode(value);
    newNode.next = this.head;
    this.head = newNode;

    //* Below is the concise way to write the lines above
    // this.head = new LinkListNode(value, this.head);

    this.size += 1;
  }

  appendToTail(value: number) {}

  /* value is the new value to be put into a node and added to the list
n is the index after which the new node should be added */
  appendToNth(value: number, n: number) {
    // your work here
    // create a node whose value is `value`
    // add it after the Nth-index node
    /* (note: the order you move the pointers around matters. Head should only move to a node once that node is connected to the rest of the list, or else you will lose the list!)*/
  }

  // iterateListWithTwoPointers() that uses two pointers ‘curr’ and ‘prev’ and brings those two pointers through every item in the list
  iterateListWithTwoPointers() {
    let prev: LinkListNode | null = null;
    let curr = this.head;

    while (curr) {
      console.log("prev:", prev ? prev.value : null, "curr:", curr.value);
      prev = curr;
      curr = curr.next;
    }
  }
}

const linkedlist = new LinkedList();
console.log(linkedlist); // should be empty

// Making a new Head node every time (adding to beginning of list):
linkedlist.appendToHead(15); // becomes Head node (and Tail node)
linkedlist.appendToHead(9); // becomes new Head node; 15 is still Tail
linkedlist.appendToHead(26); // becomes new Head node; 15 is still Tail
linkedlist.printList(); // should be 26-9-15
linkedlist.iterateListWithTwoPointers();
