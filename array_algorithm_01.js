//  অ্যারেতে থাকা সর্বনিম্ন ভ্যালু বের করো

const arr = [3, 4, 66, 8, 20, 1];
let minValue = arr[0];
for (i of arr) {
  if (i < minValue) {
    minValue = i;
  }
}

// ES6 code
const minVal = Math.min(...arr);

console.log(minVal);
