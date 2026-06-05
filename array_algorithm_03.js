let myArray = [64, 34, 25, 5, 22, 11, 90, 12];

const n = myArray.length;

for (let i = 0; i < n - 1; i++) {
  let minIndex = i;

  for (let j = i + 1; j < n; j++) {
    if (myArray[j] < myArray[minIndex]) {
      minIndex = j;
    }
  }

  const temp = myArray[minIndex];
  myArray[minIndex] = myArray[i];
  myArray[i] = temp;
}

console.log("Sorted array:", myArray);
