'use strict'

function readInput() {
	/** @type {HTMLTextAreaElement} */
	let elem = document.querySelector('#input')
	let input = elem.value
	console.time('solve')
	return input
}

/**
 * @param {any} output
 */
function writeOutput(output) {
	console.timeLog('solve')
	console.log('Output:', output)
	/** @type {HTMLOutputElement} */
	let elem = document.querySelector('#output')
	elem.value = output
}
