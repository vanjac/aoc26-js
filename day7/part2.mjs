'use strict'

let searchName = 'X'

let absRegex = /(\w+) is at (\d+),(\d+)/
let relRegex = /(\w+) is ([-+]\d+),([-+]\d+) from (\w+)/
let betRegex = /(\w+) is between (\w+) and (\w+)/

/** @type {Map<string, number>} */
let varIdxs = new Map()

/**
 * @param {string} name
 */
function addVar(name) {
	if (!varIdxs.has(name)) {
		varIdxs.set(name, varIdxs.size)
	}
}

let lines = readInput().trim().split('\n')
for (let line of lines) {
	/** @type {RegExpExecArray} */
	let match
	if (match = absRegex.exec(line)) {
		addVar(match[1])
	} else if (match = relRegex.exec(line)) {
		addVar(match[1])
		addVar(match[4])
	} else if (match = betRegex.exec(line)) {
		addVar(match[1])
		addVar(match[2])
		addVar(match[3])
	}
}

let cols = varIdxs.size + 1
/** @type {number[][]} */
let xmat = []
/** @type {number[][]} */
let ymat = []

for (let line of lines) {
	/** @type {number[]} */
	let xrow = Array(cols).fill(0)
	let yrow = Array(cols).fill(0)
	/** @type {RegExpExecArray} */
	let match
	if (match = absRegex.exec(line)) {
		let varIdx = varIdxs.get(match[1])
		xrow[varIdx] = 1
		xrow[cols - 1] = -Number(match[2])
		yrow[varIdx] = 1
		yrow[cols - 1] = -Number(match[3])
	} else if (match = relRegex.exec(line)) {
		let toIdx = varIdxs.get(match[1])
		let fromIdx = varIdxs.get(match[4])
		xrow[toIdx] = -1
		xrow[fromIdx] = 1
		xrow[cols - 1] = Number(match[2])
		yrow[toIdx] = -1
		yrow[fromIdx] = 1
		yrow[cols - 1] = Number(match[3])
	} else if (match = betRegex.exec(line)) {
		let zIdx = varIdxs.get(match[1])
		let xIdx = varIdxs.get(match[2])
		let yIdx = varIdxs.get(match[3])
		xrow[zIdx] = -2
		xrow[xIdx] = 1
		xrow[yIdx] = 1
		yrow[zIdx] = -2
		yrow[xIdx] = 1
		yrow[yIdx] = 1
	}
	xmat.push(xrow)
	ymat.push(yrow)
}

/**
 * @param {number[]} row
 */
function findPivot(row) {
	let idx = row.findIndex(v => v != 0)
	return (idx == -1) ? row.length : idx
}

/**
 * @param {number[][]} mat
 * @param {number} solveCol
 */
function gauss(mat, solveCol) {
	let isEchelon = false
	while (!isEchelon) {
		mat.sort((a, b) => findPivot(a) - findPivot(b))
		let prevPivot = -1
		isEchelon = true
		for (let [r, row] of mat.entries()) {
			let pivot = findPivot(row)
			if (pivot >= row.length) { continue }
			let p = row[pivot]
			row.forEach((v, c) => row[c] = v / p)
			if (pivot == prevPivot) {
				isEchelon = false
				row.forEach((v, c) => row[c] = v - mat[r-1][c])
			}
			prevPivot = pivot
		}
	}
	let pivotRows = []
	for (let row of mat) {
		let pivot = findPivot(row)
		if (pivot < row.length) {
			pivotRows[pivot] = row
		}
	}
	for (let r = mat.length - 1; r >= 0; r--) {
		let row = mat[r]
		let pivot = findPivot(row)
		for (let c = pivot + 1; c < row.length; c++) {
			let fac = row[c]
			if (fac != 0 && pivotRows[c]) {
				row.forEach((_, j) => row[j] -= pivotRows[c][j] * fac)
			}
		}
	}
	let row = pivotRows[solveCol]
	return -row[row.length - 1]
}

let solveX = gauss(xmat, varIdxs.get(searchName))
let solveY = gauss(ymat, varIdxs.get(searchName))
writeOutput(`${solveX},${solveY}`)
