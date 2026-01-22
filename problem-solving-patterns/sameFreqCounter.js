// Write a function called same, which accepts two arrays.
// The function should return true if every value in the array has its 
// corresponding value squared in the second array.
// The frequency of the values must be the same, and the order doesn’t matter.
function same(arr1, arr2) {
    // if lengths differ then frequency of values cannot be the same
    if (arr1.length !== arr2.length) {
        return false;
    }

    const freqCounter1 = {}; // for arr1
    const freqCounter2 = {}; // for arr2

    for (const val of arr1) {
        // using the values as keys
        // if key already in freqCounter then increment the count by 1, else initialize to 1
        freqCounter1[val] = (freqCounter1[val] || 0) + 1; // using short-circuit evaluation
    }

    for (const val of arr2) {
        freqCounter2[val] = (freqCounter1[val] || 0) + 1; // using SSE
    }

    for (const val of arr1) {
        // doesn't have the squared
        if (!freqCounter2.hasOwnProperty(val ** 2)) {
            return false;
        }
        // check frequency
        if (!freqCounter1[val] == freqCounter2[val ** 2]) {
            return false;
        }
    }
    return true;
}

console.log(same([1, 2, 3, 4], [9, 1, 16, 4]));