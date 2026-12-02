'use strict'

/** @type {{[color: string]: number}} */
let seq = {r: 0, o: 1, y: 2, g: 3, b: 4, v: 5}

let program = readInput()

/** @type {number[]} */
let instCounts = [0, 0, 0, 0, 0, 0]
for (let c of program) {
	instCounts[seq[c]] ++
}

let pos = 0
function move() {
	let cur = pos % 6
	for (let tst = cur + 6; tst > cur; tst--) {
		if (instCounts[tst % 6]) {
			instCounts[tst % 6] --
			pos += tst - cur
			return true
		}
	}
	return false
}

while (move()) {}
writeOutput(pos)
