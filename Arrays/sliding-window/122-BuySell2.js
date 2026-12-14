"use strict";

const buySell = function (nums) {
  let maxProfit = 0;

  for (let right = 1; right < nums.length; right++) {
    if (nums[right] > nums[right - 1]) {
      maxProfit += nums[right] - nums[right - 1];
    }
  }
  return maxProfit;
};

console.log(buySell([7, 1, 5, 3, 6, 4]));
