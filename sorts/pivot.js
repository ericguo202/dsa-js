import swap from "./swap.js";

function pivot(arr, comparator, start=0, end=arr.length - 1) {
    let pivot = arr[start];
    let pivotIdx = start; // index we need to move the pivot to
    for (let i = start + 1; i <= end; i++) {
        if (comparator(arr[i], pivot) < 0) { // if arr[i] should go before pivot
            pivotIdx++;
            swap(arr, pivotIdx, i);
            console.log("Swap made. ", arr);
        }
    }
    swap(arr, start, pivotIdx);
    return pivotIdx;
}

export default pivot;
