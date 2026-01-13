class MinHeap {
  constructor() {
    this.heap = [];
  }

  swap(i, j) {
    let temp = this.heap[i];
    this.heap[i] = this.heap[j];
    this.heap[j] = temp;
  }

  getLeftIndex(i) {
    return 2 * i + 1;
  }

  getRightIndex(i) {
    return 2 * i + 2;
  }

  getParentIndex(i) {
    return Math.floor((i - 1) / 2);
  }

  addElement(num) {
    this.heap.push(num);
    this.heapifyUp();
  }

  heapifyUp() {
    let index = this.heap.length - 1;
    while (index > 0) {
      let parent = this.getParentIndex(index);
      if (this.heap[parent] > this.heap[index]) {
        this.swap(parent, index);
        index = parent;
      } else break;
    }
  }

  extractMin() {
    let len = this.heap.length;
    if (len === 0) return null;
    if (len === 1) return this.heap.pop();
    let min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.heapifyDown();
    return min;
  }

  heapifyDown() {
    let index = 0;
    let len = this.heap.length;
    while (this.getLeftIndex(index) < len) {
      let small = this.getLeftIndex(index);
      let right = this.getRightIndex(index);

      if (right < len && this.heap[right] < this.heap[small]) {
        small = right;
      }
      if (this.heap[index] > this.heap[small]) {
        this.swap(index, small);
        index = small;
      } else break;
    }
  }

  peek() {
    return this.heap[0] || null;
  }
}

const obj = new MinHeap();

const arr1 = [2, 11, 3, 10, 4, 9, 5, 8, 6, 12, 1, 7];
const arr2 = [4, 10, 2, 9, 1, 8, 3];
const arr3 = [1, 9, 2, 8, 3, 7, 4, 6, 5, 10];

for (let num of arr3) {
  obj.addElement(num);
}

while (obj.heap.length > 0) {
  console.log(obj.extractMin());
}
