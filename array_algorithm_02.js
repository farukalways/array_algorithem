const myArray = [64, 34, 25, 12, 22, 11, 90, 5, 56, 78, 90, 2];
// const myArray = [1, 2, 3, 4, 5, 67];

let n = myArray.length;

for (let i = 0; i < n - 1; i++) {
  let swapped = false;

  for (let j = 0; j < n - i - 1; j++) {
    console.log(j + 1);
    if (myArray[j] > myArray[j + 1]) {
      let temp = myArray[j];
      myArray[j] = myArray[j + 1];
      myArray[j + 1] = temp;

      swapped = true;
    }
  }

  if (!swapped) {
    break;
  }
}
