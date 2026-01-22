/*
Write a function called maxSubArraySum that accepts an array of integers and a number called n. 
The function should calculate the maximum sum of n consecutive elements in the array.
If the number is greater than the length of the array, the function should return null
*/

function maxSum(arr, n) {
    if (n > arr.length) return null;

    let max = -Infinity;

    for (let i = 0; i < arr.length - n + 1; i++) {
        let sum = 0;
        for (let j = i; j < i + n; j++) {
            sum += arr[j];
        }
        if (sum > max) max = sum;
    }
    return max;
}

console.log(maxSum([1, 2, 3, 4, 5, 7, 3, 5, 6, 1], 2));
