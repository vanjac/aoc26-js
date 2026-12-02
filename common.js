'use strict'

function readInput() {
	/** @type {HTMLTextAreaElement} */
	let elem = document.querySelector('#input')
	return elem.value
}

/**
 * @param {any} output
 */
function writeOutput(output) {
	console.log('Output:', output)
	/** @type {HTMLOutputElement} */
	let elem = document.querySelector('#output')
	elem.value = output
}
