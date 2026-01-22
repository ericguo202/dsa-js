import swap from "./swap.js";

/* Bubble sort example:
[5, 3, 2, 1, 4]
5 larger than 3 so swap
[3, 5, 2, 1, 4]
5 larger than 2 so swap
[3, 2, 5, 1, 4]
5 larger than 1 so swap
[3, 2, 1, 5, 4]
5 larger than 4 so swap
[3, 2, 1, 4, 5]. 5 is now sorted, the end element is now 4
*/

function bubbleSort(arr, comparator) {
    if (typeof comparator !== "function") {
        comparator = (a, b) => a - b;
    }
    
    for (let end = arr.length - 1; end >= 0; end--) {
        for (let i = 0; i < end; i++) {
            if (comparator(arr[i], arr[i+1]) > 0) { // arr[i] should go after arr[i+1]
                swap(arr, i, i+1);
            } 
        }
        console.log("Iteration done: ", arr);
    }
    return arr;
}

function bubbleSortOptimized(arr, comparator) {
    if (typeof comparator !== "function") {
        comparator = (a, b) => a - b;
    }

    for (let end = arr.length - 1; end >= 0; end--) {
        let noSwaps = true; // assume no swaps are going to be made
        for (let i = 0; i < end; i++) {
            if (comparator(arr[i], arr[i+1]) > 0) { // arr[i] should go after arr[i+1]
                swap(arr, i, i+1);
                noSwaps = false;
            } 
        }
        console.log("Iteration done: ", arr);
        if (noSwaps) break; // if no swaps were made this means array was fully sorted
    }
    return arr;
}

bubbleSort([5, 3, 2, 1, 4]);
bubbleSortOptimized([10, -1, -4, 2, 5, 8]);