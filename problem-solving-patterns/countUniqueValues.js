/*
Accepts a sorted array of integers, and counts the unique values in that array.
There can be negative integers in the array, but the array will always be sorted.
You may mutate the array.
*/

// [0, 0, 1, 1, 1, 2, 5, 5, 7, 10, 10]
function countUniqueValues(arr) {
    let i = 0;
    let j = 1;

    if (arr.length === 0) return 0;

    // since we know the array is sorted, all non-unique values will be next to each other
    while (j < arr.length) {
        if (arr[i] !== arr[j]) {
            i++;
            arr[i] = arr[j]; // since we can mutate the array, we move all the unique values to the left
        }
        j++;
    }

    return i + 1;
}

console.log(countUniqueValues([0, 0, 1, 1, 1, 2, 5, 5, 7, 10, 10])); // 6

// What if we can't mutate the array
// Idea: Use an object/dictionary

function countUniqueValuesV2(arr) {
   const freqCounter = {}; // since the keys of an object must be unique
   for (let val of arr) {
    freqCounter[val] = 0;
   }
   return Object.keys(freqCounter).length;
}

countUniqueValuesV2([0, 0, 1, 1, 1, 2, 5, 5, 7, 10, 10]);

// However, that code has O(n) space complexity. Since know the array is sorted, what if we 
// return to the multiple pointers method

function countUniqueValuesV3(arr) {
    if (arr.length === 0) return 0;

    // length must be >= 1
    let i = 0;
    let j = 1;
    let count = 1;

    // since we know the array is sorted, all non-unique values will be next to each other
    while (j < arr.length) {
        if (arr[i] !== arr[j]) {
            count++;
            i = j; // move i to the index of the new-found unique value
        }
        j++;
    }

    return count;
}


console.log(countUniqueValuesV3([0, 0, 1, 1, 1, 2, 5, 5, 7, 10, 10]));