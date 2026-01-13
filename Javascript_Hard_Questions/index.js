let count = 0;
function print() {
  let sum = count++;
  console.log("count", count, sum);
  if (count == 100) return;
  // print();
}

print();
