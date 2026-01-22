import pivot from "./pivot.js";

function quicksort(arr, comparator, start=0, end=arr.length-1) {
    if (typeof comparator !== "function") {
        comparator = (a, b) => a - b;
    }

    console.log("Quicksort function called");
    console.log(arr);
    console.log(`Start: ${start}, end: ${end}`);
    if (start >= end) return arr;

    console.log("Doing the sort");
    let pivotIdx = pivot(arr, comparator, start, end);
    quicksort(arr, comparator, start, pivotIdx - 1);
    quicksort(arr, comparator, pivotIdx + 1, end);
    return arr;
} 

const arr1 = [5, 2, 9, 4, 7, 6, 8, 1, 3];
quicksort(arr1);
console.log(arr1);