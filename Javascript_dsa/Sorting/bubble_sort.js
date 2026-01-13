function bubble_sort(arr) {
  while (true) {
    let swap = 0;
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] < arr[i - 1]) {
        [arr[i], arr[i-1]] = [arr[i-1], arr[i]];
        swap++;
      }
    }
    if (swap == 0) break;
  }
  console.log(arr);
}

// bubble_sort([42, 7, 19, 3, 88, 14, 27, 1]);
bubble_sort([6, 2, 0, 9, 1, 7, 4, 4, 8]);
