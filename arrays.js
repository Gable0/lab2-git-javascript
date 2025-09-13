/** 
*Array utilites for Lab 2
*@file 'arrays.js'
*@author '<Gable Krich>'
*/

/**
*Sum all elements in array
*@param {number[]} arr - array of numbers
*@returns {numbers} sum of all elements
*/

export function sum(arr){
	if(!Array.isArray(arr)){
		throw new Error('Input must be an array');
	}
	//my test
	if(!arr.every(n => typeof n === 'number')){
		throw new Error('Array must contain only numbers');
	}
	return arr.reduce((acc, num) => acc + num, 0);
}

/**
*Calculate average of array
*@param {numbers[]} arr - array of numbers
*@returns average vaule 
*/ 

export function average(arr){
	if(!Array.isArray(arr) || arr.length === 0){
                throw new Error('Input must be a non-empty array');
        }
	return sum(arr) / arr.length; 
}

/**
*filter for even numbers
*@param {numbers[]} arr - array of numbers
*@returns {numbers[]} array of even numbers
*/

export function filterEven(arr){
        if(!Array.isArray(arr)){
                throw new Error('Input must be an array');
        }
        return arr.filter(num => num % 2 === 0);
}

/**
*filter for odd numbers
*@param {numbers[]} arr - array of numbers
*@returns {numbers[]} array of odd numbers
*/

export function filterOdd(arr){
        if(!Array.isArray(arr)){
                throw new Error('Input must be an array');
        }
        return arr.filter(num => num % 2 !== 0);
}

/**
*Remove duplicates
*@param {Array} arr - array with possible duplicates
*@returns {Array} array with unique values
*/

export function removeDuplicates(arr){
	if(!Array.isArray(arr)){
                throw new Error('Input must be an array');
        }
	return[...new Set(arr)];
}

