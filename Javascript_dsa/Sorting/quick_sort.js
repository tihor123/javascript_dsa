// 10, 80, 90, 60, 30, 20;
// 6, 3, 5, 4, 2, 1, 9;
// 4, 6, 7, 10, 16, 12, 13, 14;

// Quick Sort
// It works on divide and conquor.
// Choose an element and find the correct index for that element. Once it is done that means one element is sorted.
// After that perform the same operation in the left side of the sorted element and the right side of the sorted element.

function partition(arr, l, h) {
  let pivot = arr[h];
  let pi = l;
  for (let i = l; i < h; i++) {
    if (arr[i] <= pivot) {
      swap(arr, i, pi);
      pi++;
    }
  }
  swap(arr, pi, h);
  return pi;
}

function quickSort(arr, low, high) {
  if (low >= high) return;
  let pi = partition(arr, low, high);
  quickSort(arr, low, pi - 1);
  quickSort(arr, pi + 1, high);
}

function swap(arr, i, j) {
  let tmp = arr[i];
  arr[i] = arr[j];
  arr[j] = tmp;
}

// const arr = [10, 80, 90, 60, 30, 20];
// const arr = [6, 3, 5, 4, 2, 1, 9];
const arr = [4, 6, 7, 10, 16, 12, 13, 14];
const n = arr.length;
quickSort(arr, 0, n - 1);
console.log(arr);
