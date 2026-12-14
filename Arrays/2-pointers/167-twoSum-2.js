"use strict";

const twoSum = function (numbers, target) {
  // let map = new Map();
  // for (let i = 0; i < numbers.length; i++) {
  //   if (map.has(target - numbers[i])) {
  //     return [i + 1, map.get(target - numbers[i]) + 1];
  //   } else {
  //     map.set(numbers[i], i);
  //   }
  // }
  // Constant Space - 2 pointers

  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    if (numbers[left] + numbers[right] === target) {
      return [left + 1, right + 1];
    } else if (numbers[left] + numbers[right] > target) {
      right--;
    } else {
      left++;
    }
  }
};
console.log(twoSum([-1, 0], -1));
