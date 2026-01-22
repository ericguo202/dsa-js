// An anagram is a word, phrase, or name formed by rearranging the characters of another,
// such as "cinema" which is formed by "iceman"
// Given two strings, write a function to determine if the second is an anagram of the first
// Example:
/*
 * 'aaz' and 'zza' false
 * '' and '' true
 * 'rat' and 'car' false
 * 'anagram' and 'nagaram' true
 * 'awesome' and 'awesom' false
 */
// Use the frequency counter pattern
function validAnagram(str1, str2) {
    // the number of characters must be the same for both strings
    if (str1.length !== str2.length) {
        return false;
    }
    
    // set up the frequency counters and fill them in
    const freqCounter1 = {};
    const freqCounter2 = {};
    for (const char of str1) {
        freqCounter1[char] = (freqCounter1[char] || 0) + 1;
    }
    for (const char of str2) {
        freqCounter2[char] = (freqCounter2[char] || 0) + 1;
    }

    for (const char of str1) {
        if (!(char in freqCounter2)) {
            return false;
        }
        if (freqCounter1[char] !== freqCounter2[char]) {
            return false;
        }
    }
    return true;
}

console.log(validAnagram('      ', 'bagram'));
