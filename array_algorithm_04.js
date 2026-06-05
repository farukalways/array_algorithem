// let my_array = [34, 64, 25, 12, 22, 11, 90, 5];

// let n = my_array.length;

// for (let i = 1; i < n; i++) {
//   let insert_index = i;
//   let current_value = my_array[i];

// i এর আগের sorted অংশে খুঁজবো কোথায় insert হবে
//   for (let j = i - 1; j >= 0; j--) {
//     if (my_array[j] > current_value) {
//       insert_index = j;
//     }
//   }

//   my_array.splice(i, 1);

//   my_array.splice(insert_index, 0, current_value);
// }

// console.log("Sorted array:", my_array);

let my_array = [34, 64, 25, 12, 22, 11, 90, 5];

let n = my_array.length;

for (let i = 1; i < n; i++) {
  let insert_index = i;
  let current_value = my_array[i];

  for (let j = i - 1; j >= 0; j--) {
    if (my_array[j] > current_value) {
      my_array[j + 1] = my_array[j];
      insert_index = j;
    } else {
      break;
    }
  }

  my_array[insert_index] = current_value;
}

console.log("Sorted array:", my_array);
