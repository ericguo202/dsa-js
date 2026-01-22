import swap from "./swap.js";

/* Example of insertion sort:
[5, 3, 2, 1, 4]
start at the second elemnt. Compare with the first
3 is less than 5, so swap 3 and 5
[3, 5, 2, 1, 4]
2 is less than 5, so swap 2 and 5
2 is less than 3, so swap 2 and 3
[2, 3, 5, 1, 4]
1 is less than 5, so swap 1 and 5
1 is less than 3, so swap 1 and 3
1 is less than 2, so swap 1 and 2
[1, 2, 3, 5, 4]
4 is less than 5, so swap 4 and 5
[1, 2, 3, 4, 5]
*/

function insertionSort(arr, comparator) {
    if (typeof comparator !== "function") {
        comparator = (a, b) => a - b;
    }
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j > 0; j--) {
            if (comparator(arr[j], arr[j-1]) < 0) { // arr[j] goes before arr[j-1]
                swap(arr, j, j-1);
            }
        }
        console.log("Iteration done: ", arr);
    }
    return arr;
}

insertionSort([5, 3, 2, 1, 4]);