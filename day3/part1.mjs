'use strict'

let mapStr = readInput()
/** @type {number[][]} Each row is array of tree column numbers */
let treeRows = []

for (let line of mapStr.trim().split('\n')) {
	let row = []
	for (let x = 0; x < line.length; x++) {
		if (line[x] == '#') {
			row.push(x)
		}
	}
	treeRows.push(row)
}

let numSquares = 0
for (let y1 = 0; y1 < treeRows.length; y1++) {
	let row = treeRows[y1]
	for (let i = 0; i < row.length - 1; i++) {
		for (let j = i + 1; j < row.length; j++) {
			let x1 = row[i]
			let x2 = row[j]
			let sqSize = x2 - x1
			let row2 = treeRows[y1 + sqSize]
			if (row2 && row2.includes(x1) && row2.includes(x2)) {
				numSquares++
			}
		}
	}
}
writeOutput(numSquares)
