/*
Write a function called maxSubArraySum that accepts an array of integers and a number called n. 
The function should calculate the maximum sum of n consecutive elements in the array.
If the number is greater than the length of the array, the function should return null
Use the sliding window pattern
*/

function maxSum(arr, n) {
    if (n > arr.length) return null;

    // first sum up the first n elements - that is the base minimum
    let max = 0;
    for (let i = 0; i < n; i++) {
        max += arr[i];
    }

    let sum = max;
    // then we create a window of size n and move up by 1 each time
    for (let i = n; i < arr.length; i++) {
        let sum = sum - arr[i - n] + arr[i];
        max = Math.max(max, sum); // assign to max whatever's bigger, max or sum
    }

    return max;
}