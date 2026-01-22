import merge from "./merge.js";

function mergeSort(arr, comparator) {
    if (typeof comparator !== "function") {
        comparator = (a, b) => a - b;
    }
    if (arr.length <= 1) {
        console.log("Hit base case");
        return arr; // base case
    }
    console.log("Hit recursive step");
    let mid = Math.floor(arr.length / 2);
    let left = mergeSort(arr.slice(0, mid), comparator);
    let right = mergeSort(arr.slice(mid), comparator);
    console.log("Merging");
    return merge(left, right, comparator);
}

console.log(mergeSort([6, 2, 3, 1, 5, 4]));