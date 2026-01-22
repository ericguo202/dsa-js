import {getDigit, mostDigits} from "./radixSortHelpers.js"

function radixSort(arr) {
    let maxDigits = mostDigits(arr);
    for (let place = 0; place < maxDigits; place++) {
        const buckets = Array.from({length: 10}, () => []);
        for (let num of arr) {
            let digit = getDigit(num, place);
            buckets[digit].push(num);
        }
        arr = [].concat(...buckets);
    }
    return arr;
}

console.log(radixSort([24, 2, 69, 203, 5337, 23]));


