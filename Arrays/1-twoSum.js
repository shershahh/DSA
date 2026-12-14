"use strict";

const twoSum = function (nums, target) {
  //Brute-force

  // for(let [index, item] of nums.entries()) {
  //     if(item < target){
  //         for(let j=index+1; j< nums.length; j++){
  //             if(target-item) return [index, j];
  //             else continue;
  //         }
  //     }
  //     else continue;
  // }

  //optimal - o(n)
  // const obj = {};
  // for(let i=0; i< nums.length; i++){
  //     if(obj[target-nums[i]] !== undefined){
  //         return [obj[target-nums[i]], i]
  //     }
  //     else {
  //         obj[nums[i]] = i
  //     }
  // }
  // return 'no values found'

  // Optimal 2 - Binary search - O(log(n)) + O(n*log(n)) -- sort the array;
  const sortedArr = nums.slice().sort((a, b) => a - b); // [2,7,11,15]
  let low = 0;
  let high = sortedArr.length - 1;
  const items = itemList(low, high, sortedArr, target);
  console.log(items, nums);
  return [nums.indexOf(items[0]), nums.indexOf(items[1])];
};

const itemList = function (low, high, nums, target) {
  while (low < high) {
    let mid = Math.round((low + high) / 2);
    if (nums[low] + nums[high] === target) {
      return [nums[low], nums[high]];
    } else if (nums[mid] > target) {
      high = mid - 1;
      continue;
    } else if (nums[mid] < target) {
      low = mid + 1;
      continue;
    }
  }
};

console.log(twoSum([15, 7, 2, 11], 9));
