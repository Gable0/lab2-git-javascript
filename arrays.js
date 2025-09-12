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
		throw new Error('Input must be an array);
	}
	return arr.reduce((acc, num_ => acc + num, 0);
}

/**
*Calculate average of array
*@param {numbers[]} arr - array of numbers
*@returns average vaule 
*/ 

export function average(arr){
	if(!Array.isArray(arr)){
                throw new Error('Input must be an array);
        }
	return sum(arr) / arr.length; 
}
