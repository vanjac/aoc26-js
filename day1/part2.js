'use strict'

/**
 * @param {string} input
 */
function solve(input) {
	/** @type {Map<number, number>} */
	let idCounts = new Map()
	for (let s of input.trim().split('\n')) {
		let id = parseInt(s, 10)
		let count = idCounts.get(id) ?? 0
		idCounts.set(id, count + 1)
	}
	console.log(idCounts)
	let entries = [...idCounts.entries()]
	let sorted = entries.sort((a, b) => a[1] - b[1])
	return sorted[0][0] * sorted[1][0] * sorted[2][0]
}
