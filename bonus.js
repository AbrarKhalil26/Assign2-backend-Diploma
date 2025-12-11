// My Solution:

var findKthPositive = function (arr, k) {
  let newArr = [];
  let i = 0;
  let j = 1;
  while (newArr.length < k) {
    if (arr[i] !== j) {
      newArr.push(j);
      j++;
    } else if (arr[i] === j) {
      i++;
      j++;
    }
  }
  console.log(k);
  return newArr[k - 1];
};

// ---------------------------------------
// Solution from Chat GPT

// var findKthPositive = function (arr, k) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] <= k) k++;
//     else break;
//   }
//   console.log(k);
//   return k;
// };

findKthPositive([2, 3, 4, 7, 11], 5);
findKthPositive([1, 2, 3, 4], 2);
