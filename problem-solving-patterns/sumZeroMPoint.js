/*
Write a function called sumZero that takes in a sorted array of integers. 
The function should find the first pair in which the sum is equal to zero.
Return an array that includes both values that sum to zero or undefined 
if a pair does not exist.

Using multiple pointers pattern
*/

function sumZero(arr) {
    let left = 0; // left pointer at index 0
    let right = arr.length - 1; // right pointer at last index of array
    // use a while loop instead of nested for loops
    // since we know the array is sorted
    while (left < right) {
        if (arr[left] + arr[right] === 0) {
            return [arr[left], arr[right]];
        }
        if (arr[left] + arr[right] > 0) { // value of arr[right] is too high, i.e. too positive
            right--;
        }
        else { // value of arr[left] too low
            left++;
        }
    }
}

// This is O(n) time

console.log(sumZero([-10, -5, -1, 0, 2, 3, 5, 7, 9]));