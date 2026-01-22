/*
Given an array of positive integers, some elements appear twice and others appear once. 
Find all the elements that appear twice in this array. If no duplicates, return an empty array.
Note that you can return the elements in any order.
Time Complexity - O(n)
*/

function findAllDuplicates(arr) {
    const duplicates = [];
    const elements = {};

    for (const num of arr) {
        if (elements[num]) {
            duplicates.push(num);
        }
        else {
            elements[num] = 1;
        }
    }
    return duplicates;
}

console.log(findAllDuplicates([4, 3, 2, 1, 0, 1, 2, 3]));