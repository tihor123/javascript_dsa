class Node {
    constructor(val) {
        this.val = val;
        this.next = null
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0
    }

    append(val) {
        let newNode = new Node(val)
        if (!this.head) {
            this.head = newNode
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next
            }
            current.next = newNode
        }
        this.size++;
    }

    prepend(val) {
        let node = new Node(val)
        node.next = this.head;
        this.head = node
        this.size++;
    }

    insertAt(val, index) {
        if (index < 0 || index > this.size) {
            return;
        }
        if (index === 0) {
            this.prepend(val)
            return;
        } else if (index === this.size) {
            this.append(val)
            return;
        } else {
            let newNode = new Node(val);
            let current = this.head;
            while (index > 0) {
                current = current.next;
                index--;
            }
            console.log(index, current)
            let temp = current.next;
            newNode.next = temp;
            current.next = newNode;
        }
    }

    print() {
        let p = this.head
        while (p) {
            console.log(p.val)
            p = p.next
        }
    }
}

let head = new LinkedList();
head.append(20);
head.append(30);
head.append(40);
head.prepend(5);
head.prepend(10);
head.prepend(15);
head.insertAt(25, 6)

head.print()





