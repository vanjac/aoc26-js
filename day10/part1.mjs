'use strict'

/**
 * @param {number} x
 * @param {number} y
 * @param {number} cellDist
 * @param {string[][]} map
 * @param {number[][]} distMap
 */
function fillDistances(x, y, cellDist, map, distMap) {
	if (map[y]?.[x] == null || map[y][x] == '#') {
		return
	}
	if (distMap[y][x] <= cellDist) {
		return
	}
	distMap[y][x] = cellDist
	fillDistances(x - 1, y, cellDist + 1, map, distMap)
	fillDistances(x + 1, y, cellDist + 1, map, distMap)
	fillDistances(x, y - 1, cellDist + 1, map, distMap)
	fillDistances(x, y + 1, cellDist + 1, map, distMap)
}

/**
 * @param {string[][]} map
 * @param {string} c
 * @returns {Generator<[number, number]>}
 */
function* findPositions(map, c) {
	for (let [y, row] of map.entries()) {
		for (let [x, cell] of row.entries()) {
			if (cell == c) {
				yield [x, y]
			}
		}
	}
}

let regions = readInput().trim().split('\n\n')
let product = 1
for (let region of regions) {
	let map = region.split('\n').map(row => [...row])
	let xLen = map[0].length
	let yLen = map.length
	let distMap = [...Array(yLen)].map(_ => Array(xLen).fill(Number.MAX_SAFE_INTEGER))
	for (let [sx, sy] of findPositions(map, 'S')) {
		fillDistances(sx, sy, 0, map, distMap)
	}
	let instCount = 0;
	for (let [rx, ry] of findPositions(map, '@')) {
		console.log(distMap[ry][rx])
		instCount += distMap[ry][rx]
	}
	product *= instCount
}
writeOutput(product)
