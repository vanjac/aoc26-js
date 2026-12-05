'use strict'

/** @type {HTMLTextAreaElement} */
let inputElem = document.querySelector('#input')
/** @type {HTMLOutputElement} */
let outputElem = document.querySelector('#output')

function readInput() {
	let input = inputElem.value
	console.time('solve')
	return input
}

/**
 * @param {any} output
 */
function writeOutput(output) {
	console.timeLog('solve')
	console.log('Output:', output)
	outputElem.value = output
}

let prevInput = window.localStorage.getItem('input')
if (prevInput) {
	inputElem.value = prevInput
}
window.addEventListener('beforeunload', () => {
	window.localStorage.setItem('input', inputElem.value)
})
