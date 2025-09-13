//Math utility functions

/**
*Match Utilities for learning purposes
*@file 'math.js'
*@author '<Gable Krich>'
*/

/**
*Add two numbers
*@param {number} a - First number
*@param {number} b - Second number
*@returns {number} Sum of a and b
*/

export function add(a, b) {
	if((typeof a !== "number") || (typeof b !== "number")){
		throw new Error("Cannot add strings");
	}
	//my test
	if (!Number.isFinite(a) || !Number.isFinite(b)) {
    		throw new Error("Inputs must be finite numbers");
	}
	return a + b;
}

/**
*Subtract two numbers
*@param {number} a - First number
*@param {number} b - Second number
*@returns {number} Diffrence of a and b
*/

export function subtract(a, b) {
	return a - b;
}

/**
*Multiply two numbers
*@param {number} a - First number
*@param {number} b - Second number
*@returns {number} Product of a and b
*/

export function multiply(a, b) {
	return a * b;
}

/**
*Divide two numbers
*@param {number} a - First number
*@param {number} b - Second number
*@returns {number} Quotient
*@returns {Error} If b is zero
*/

export function divide(a, b) {
	if (b == 0){
		throw new Error('Cannot divide by zero')
	}
	return a / b;
}

/**
*Calculate power
*@param {number} base - Base number
*@param {number} exponent - Exponent
*@returns {number} Base raised to the exponent
*/

export function power(base, exponent){
	return Math.pow(base, exponent)
}

/**
*Calculate square root
*@param {number} n - number to find square root of
*@returns {number} square root
*@returns {Error} IF n is negative 
*/

export function sqrt(n){
	if (n < 0){
		throw new Error('Cannot calculate square root of negative number');
	}
	return Math.sqrt(n);
}

/**
*Calculate factorial
*@param {number} n - number to calculate factorial of
*@param {number} Factorial of n
*@returns {Error} if n is negative
*/

export function factorial(n){
	if (n < 0){
		throw new Error('Factorial not defined for negative numbers');
	}
	if (n === 0 || n === 1) return 1;
	let result = 1;
	for (let i = 2; i <= n; i++){
		result *= i;
	}
	return result;
}
