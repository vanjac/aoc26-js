'use strict'

/** @type {{[color: string]: number}} */
let seq = {r: 0, o: 1, y: 2, g: 3, b: 4, v: 5}

let program = readInput()

let pos = 0
for (let c of program) {
	let cur = pos % 6
	let nxt = seq[c]
	if (nxt > cur) {
		pos += nxt - cur
	} else {
		pos += 6 + nxt - cur
	}
}
writeOutput(pos)
