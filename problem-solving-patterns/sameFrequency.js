function sameFrequency(num1, num2){
  const freqCounter1 = {};
  const freqCounter2 = {};
  
  while (num1 > 0) {
      let digit = num1 % 10;
      freqCounter1[digit] = (freqCounter1[digit] || 0) + 1;
      num1 = Math.floor(num1 / 10);
  }
  
  while (num2 > 0) {
      let digit = num2 % 10;
      freqCounter2[digit] = (freqCounter2[digit] || 0) + 1;
      num2 = Math.floor(num2 / 10);
  }
  
  console.log(freqCounter1['dogs']);
}

sameFrequency(182, 281);
