'use strict'

let mapStr = readInput()
/** @type {[number, number][]} */
let trees = []
/** @type {boolean[][]} */
let treeMap = []

for (let [y, line] of mapStr.trim().split('\n').entries()) {
	treeMap.push(Array(line.length).fill(false))
	for (let x = 0; x < line.length; x++) {
		if (line[x] == '#') {
			trees.push([x, y])
			treeMap[y][x] = true
		}
	}
}

let numSquares = 0
for (let i = 0; i < trees.length - 1; i++) {
	for (let j = i + 1; j < trees.length; j++) {
		let [x1, y1] = trees[i]
		let [x2, y2] = trees[j]
		let x3 = x1 + y1 - y2
		let y3 = y1 + x2 - x1
		let x4 = x2 + y1 - y2
		let y4 = y2 + x2 - x1
		if (treeMap[y3]?.[x3] && treeMap[y4]?.[x4]) {
			numSquares++
		}
	}
}
writeOutput(numSquares / 2) // each square counted twice
