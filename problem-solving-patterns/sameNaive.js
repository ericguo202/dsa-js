// Write a function called same, which accepts two arrays.
// The function should return true if every value in the array has its 
// corresponding value squared in the second array.
// The frequency of the values must be the same, and the order doesn’t matter.
function same(arr1, arr2) {
    // if lengths differ then frequency of values cannot be the same
    if (arr1.length !== arr2.length) {
        return false;
    }

    for (let i = 0; i < arr1.length; i++) {
        const correctIndex = arr2.indexOf(arr1[i] ** 2);
        if (correctIndex == -1) {
            return false;
        }
        arr2.splice(correctIndex, 1); // remove the element from arr2 if found
        // this way that element doesn't get used again based on the frequency condition
    }
    return true;
}

const arr1 = [1, 2, 3, 1];
const arr2 = [9, 1, 16, 4];

console.log(same(arr1, arr2));