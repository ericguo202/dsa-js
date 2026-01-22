// Example usage: getDigit(12345, 0) will return 5 while getDigit(12345, 4) will return 1
function getDigit(num, place) {
    return Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
}

function countDigits(num) {
    return Math.floor(Math.log10(Math.abs(num))) + 1;
}

function mostDigits(nums) {
    let maxDigits = 0;
    for (let num of nums) {
        maxDigits = Math.max(maxDigits, countDigits(num));
    }
    return maxDigits;
}

export {getDigit, mostDigits};