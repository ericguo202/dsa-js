/*
Write a function called sumZero that takes in a sorted array of integers. 
The function should find the first pair in which the sum is equal to zero.
Return an array that includes both values that sum to zero or undefined 
if a pair does not exist.
*/

function sumZero(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === 0) {
                return [arr[i], arr[j]];
            }
        }
    }
}

// This is O(n^2) time
console.log(sumZero([-10, -5, -1, 0, 2, 3, 4, 7, 9]));