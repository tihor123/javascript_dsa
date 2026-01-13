function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let swapIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[swapIndex]) {
        swapIndex = j;
      }
    }
    let temp = arr[i];
    arr[i] = arr[swapIndex];
    arr[swapIndex] = temp;
  }
  console.log(arr);
  return arr;
}

selectionSort([42, 7, 19, 3, 88, 14, 27, 1]);
