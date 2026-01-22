// takes in two sorted arrays and a comparator
export default function merge(arr1, arr2, comparator) {
    let i = 0;
    let j = 0;
    const newArr = [];
    // while there are still elements in one or both arrays
    while (i < arr1.length || j < arr2.length) {
        if (i === arr1.length) {
            newArr.push(arr2[j++]);
        }
        else if (j === arr2.length) {
            newArr.push(arr1[i++]);
        }
        else if (comparator(arr1[i], arr2[j]) < 0) { // if arr1[i] should go before arr2[j]
            newArr.push(arr1[i++]);
        }
        else {
            newArr.push(arr2[j++]);
        }
    }
    return newArr;
}

const nA = merge([1, 3, 5], [2, 4, 6], (a, b) => a - b);
console.log(nA);