'use strict'

/** @type {{[symbol: string]: number}} */
let baseTimes = {
	'.': 0,
	'#': 0,
	'|': 2,
	'-': 3,
	'F': 5,
	'7': 7,
	'L': 11,
	'J': 13,
}
/** @type {{[symbol: string]: number}} */
let symbolConns1 = {
	//     LRUD
	'#': 0b0000,
	'|': 0b0011,
	'-': 0b1100,
	'F': 0b0101,
	'7': 0b1001,
	'L': 0b0110,
	'J': 0b1010,
	'.': 0b0000,
}
/** @type {{[symbol: string]: number}} */
let symbolConns2 = {...symbolConns1, '.': 0b1111}
/** @type {string[]} */
let connSymbols = []
for (let [s, c] of Object.entries(symbolConns1)) {
	if (c != 0) {connSymbols[c] = s}
}

let board = readInput().trim().split('\n').map(row => [...row])

let added
do {
	added = 0
	for (let y = 0; y < board.length; y++) {
		for (let x = 0; x < board[y].length; x++) {
			if (board[y][x] != '.') {
				continue
			}
			let l1 = (symbolConns1[board[y][x-1]]   & 0b0100) != 0
			let r1 = (symbolConns1[board[y][x+1]]   & 0b1000) != 0
			let u1 = (symbolConns1[board[y-1]?.[x]] & 0b0001) != 0
			let d1 = (symbolConns1[board[y+1]?.[x]] & 0b0010) != 0
			let l2 = (symbolConns2[board[y][x-1]]   & 0b0100) != 0
			let r2 = (symbolConns2[board[y][x+1]]   & 0b1000) != 0
			let u2 = (symbolConns2[board[y-1]?.[x]] & 0b0001) != 0
			let d2 = (symbolConns2[board[y+1]?.[x]] & 0b0010) != 0
			let conn1 =
				(l1 ? 0b1000 : 0) | (r1 ? 0b0100 : 0) | (u1 ? 0b0010 : 0) | (d1 ? 0b0001 : 0)
			let conn2 =
				(l2 ? 0b1000 : 0) | (r2 ? 0b0100 : 0) | (u2 ? 0b0010 : 0) | (d2 ? 0b0001 : 0)
			let newSymbol = connSymbols[conn1] ?? connSymbols[conn2]
			if (newSymbol && newSymbol != '#' && newSymbol != '.') {
				board[y][x] = newSymbol
				added++
			}
		}
	}
} while (added != 0)

console.log(board.map(row => row.join('')).join('\n'))

let microseconds = 0
for (let y = 0; y < board.length; y++) {
	for (let x = 0; x < board[y].length; x++) {
		microseconds += baseTimes[board[y][x]] * (1 + y + 1000 * x)
	}
}
writeOutput(microseconds)
