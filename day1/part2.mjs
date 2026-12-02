'use strict'

/** @type {Map<number, number>} */
let idCounts = new Map()
for (let s of readInput().trim().split('\n')) {
	let id = parseInt(s, 10)
	let count = idCounts.get(id) ?? 0
	idCounts.set(id, count + 1)
}
let entries = [...idCounts.entries()]
entries.sort((a, b) => a[1] - b[1])
writeOutput(entries[0][0] * entries[1][0] * entries[2][0])
