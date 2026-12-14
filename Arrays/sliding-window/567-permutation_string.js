"use strict";

// Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise.

// In other words, return true if one of s1's permutations is the substring of s2.

// Example 1:

// Input: s1 = "ab", s2 = "eidbaooo"
// Output: true
// Explanation: s2 contains one permutation of s1 ("ba").
// Example 2:

// Input: s1 = "ab", s2 = "eidboaoo"
// Output: false

const permutationInString = function (s1, s2) {
  // brute-force approach
  // Finda all permutations of s1 & store it in array.
  // Check if any of the permutations is present in s2

  // optimal approach
  // create 1 map for s1 - with key as each character & value as the frequency of each character in s1
  //create 2nd map for s2 with windows-length equalt to s1 & keep moving the window
  // untile the two maps are equal to each other

  //   if (s1.length > s2.length) return false;

  //   const obj1 = {};

  //   for (let i = 0; i < s1.length; i++) {
  //     if (obj1[s1[i]] !== undefined) {
  //       obj1[s1[i]]++;
  //     } else {
  //       obj1[s1[i]] = 1;
  //     }
  //   }

  //   let start = 0;
  //   let end = start + s1.length - 1;
  //   let obj2 = {};
  //   while (start < end && end < s2.length && start < s2.length) {
  //     for (let i = start; i <= end; i++) {
  //       if (obj2[s2[i]] !== undefined) {
  //         obj2[s2[i]]++;
  //       } else {
  //         obj2[s2[i]] = 1;
  //       }
  //     }
  //     // console.log(JSON.stringify(obj1) === JSON.stringify(obj2));
  //     if (JSON.stringify(obj1) === JSON.stringify(obj2)) return true;
  //     else {
  //       console.log(start, end, obj1, obj2);
  //       obj2 = {};

  //       start++;
  //       end = start + s1.length - 1;
  //     }
  //   }
  //   return false;

  if (s1.length > s2.length) return false;

  const arr1 = new Array(26).fill(0);

  for (let i = 0; i < s1.length; i++) {
    arr1[s1.charCodeAt(i) - 97]++;
  }

  let start = 0;
  let end = start + s1.length - 1;
  let arr2 = new Array(26).fill(0);
  while (start <= end && end < s2.length && start < s2.length) {
    for (let i = start; i <= end; i++) {
      arr2[s2.charCodeAt(i) - 97]++;
    }
    // console.log(JSON.stringify(obj1) === JSON.stringify(obj2));
    if (compareArrays(arr1, arr2)) return true;
    else {
      //   console.log(start, end, arr1, arr2);
      arr2.fill(0);

      start++;
      end = start + s1.length - 1;
    }
  }
  return false;
};

const compareObjects = function (obj1, obj2) {
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  return keys1.every(
    (key) => obj2.hasOwnProperty(key) && obj1[key] === obj2[key],
  );
};

const compareArrays = function (arr1, arr2) {
  return arr1.every((elem, index) => elem === arr2[index]);
};

console.log(permutationInString("ab", "eidboaoo"));
