/**
*String utilities for learning purposes
@file 'strings.js'
@author '<Gable Krich>'
*/

/**
*Reverse a string
*@param {string} str - string to reverse
*@returns {string} reversed string
*/
export function reverse(str){
	if(typeof str !== 'string'){
		throw new Error('input must be a string');
	}
	//my test
	if(str.length === 0){
		throw new Error('Input must be a non-empty string');
	}
	return str.split('').reverse().join('');
}

/**Capitalize the first letter of a string
*@param {string} str - sting to capitalize
*@returns {string} capitalized string
*/ 

export function capitalize(str){
	if (typeof str !== 'string'){
		throw new Error('Input must be a string');
	}
	if(str.length === 0) return '';
	return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

/**
*Count vowels in a string
*@param {string} str - string to count vowels in 
*@returns {string} number of vowels
*/ 

export function countVowels(str){
	if(typeof str !== 'string'){
		throw new Error('Input must be a string');
	}
	const vowels = 'aeiouAEIOU';
	let count = 0;
	for (let char of str){
		if(vowels.includes(char)){
			count++;
		}
	}
	return count;
}	

/**
*Check if a string is a palindrome
*@param {string} str - string to check
*@returns {boolean} true if palindrome, false otherwise
*/

export function  isPalindrome(str){
	if(typeof str !== 'string'){
                throw new Error('Input must be a string');
        }
	const cleaned = str.replace(/\s/g, '').toLowerCase();
	const reversed = cleaned.split('').reverse().join('');
	return cleaned == reversed;
}

