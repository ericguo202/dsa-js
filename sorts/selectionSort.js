import swap from "./swap.js";

/* Selection sort example:
[5, 3, 2, 1, 4]
Selection sort finds the smallest element and swaps that with the start
First, assume 5 is the smallest
3 is less than 5 so 3 is the smallest. 2 is less than 3 so 2 is smallest. 
1 is less than 2 is 1 is the smallest. 4 is not smaller than 1.
[1, 3, 2, 5, 4]
Now, assume 2 is the smallest.
2 is less than 3 so 2 is the smallest. Neither 5 nor 4 are smaller than 2
[1, 2, 3, 5, 4]
Now assume 3 is the smallest. Neither 5 nor 4 are smaller than 3
[1, 2, 3, 5, 4]
Now assume 5 is the smallest. 4 is smaller than 5. 
[1, 2, 3, 4, 5]
*/

function selectionSort(arr, comparator) {
    if (typeof comparator !== "function") {
        comparator = (a, b) => a - b;
    }
    for (let i = 0; i < arr.length - 1; i++) {
        let smallestIdx = i;
        for (let j = i + 1; j < arr.length; j++) {
            // find smallest element
            if (comparator(arr[j], arr[smallestIdx]) < 0) { // arr[j] should go before arr[smallest]
                smallestIdx = j;
            }
        }
        swap(arr, i, smallestIdx);
        console.log("One iteration: ", arr);
    }
    return arr;
}

selectionSort([5, 3, 2, 1, 4]);