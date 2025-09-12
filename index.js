/**
*Main entry point for Lab 2
@file 'index.js'
*@author '<Gable Krich>'
*/

//Import functions
import * as math from './math.js';
import * as strings from './strings.js';
import * as arrays from './arrays.js';

console.log('=== Testing Math Functions ===');
console.log('add(5,3) =', math.add(5,3)); //should be 8
console.log('subtract(10, 4) =', math.subtract(10, 4)); //should be 6
console.log('multiply(3, 7) =', math.multiply(3, 7)); //should be 21
console.log('divide(20, 4) =', math.divide(20, 4)); //should be 5

//Add tests for new functions
console.log('power(2, 8) =', math.power(2, 8)); //should be 256
console.log('sqrt(16) =', math.sqrt(16)); //should be 4
console.log('factorial(5) =', math.factorial(5)); //should be 120

//Add tests for the strings 
console.log('\n=== Testing String Module ===');
console.log('reverse("hello") =', strings.reverse('hello'));
console.log('capitalize("javascript") =', strings.capitalize('javascript'));
console.log('countVowels("hello world") =', strings.countVowels('hello world'));
console.log('isPalindrome("racecar") =', strings.isPalindrome('racecar'));
console.log('isPalindrome("hello") =', strings.isPalindrome('hello'));

//Add tests for the arrays
console.log('\n=== Testing Array Module ==='); 
const testArray = [1, 2, 3, 4, 5, 6];
const dupArray = [1, 2, 2, 3, 3, 4];
console.log('sum =', arrays.sum(testArray)); 
console.log('average =', arrays.average(testArray));
console.log('filterEven =', arrays.filterEven(testArrays(testArray));
console.log('filterOdd =', arrays.filterOdd(testArray));
console.log('\nArray with Duplicates:', arrays.dupArray);
console.log('removeDuplicates =', arrays.removeDuplicates(dubplicateArray));
