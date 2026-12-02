'use strict'

/** @type {Map<number, number>} */
let idCounts = new Map()
for (let s of readInput().trim().split('\n')) {
	let id = parseInt(s, 10)
	let count = idCounts.get(id) ?? 0
	idCounts.set(id, count + 1)
}
let entries = [...idCounts.entries()]
let sorted = entries.sort((a, b) => b[1] - a[1])
writeOutput(sorted[0][0] * sorted[1][0] * sorted[2][0])
