/*
Write a function called constructNote, which accepts two strings, 
a message and some letters. The function should return true if the message can be built 
with the letters that you are given, or it should return false.
    constructNote('aa', 'abc') // false
    constructNote('abc', 'dcba') // true
    constructNote('aabbcc', 'bcabcaddff') // true
Time Complexity: O(M+N)
Space Complexity: O(N) 
*/

function constructNote(message, letters) {
    const letterFreqs = {};
    // create dictionary of available letters
    for (const char of letters) {
        letterFreqs[char] = (letterFreqs[char] || 0) + 1;
    }

    // loop through message
    for (const char of message) {
        if (!(char in letterFreqs)) return false; // not present
        if (letterFreqs[char] === 0) return false; // all consumed
        letterFreqs[char] -= 1;
    }

    return true;
}

console.log(constructNote('aa', 'abc')); // false
console.log(constructNote('abc', 'dcba')); // true
console.log(constructNote('aabbcc', 'bcabcaddff')); // true