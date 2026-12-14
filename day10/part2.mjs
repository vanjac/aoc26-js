// unfinished!

'use strict'

/**
 * @param {[number, number][]} coords
 * @param {number} dx
 * @param {number} dy
 * @param {string[][]} map
 * @returns {[number, number][]}
 */
function moveRobots(coords, dx, dy, map) {
	return coords.map(([x, y]) => {
		let nx = x + dx
		let ny = y + dy
		return (map[ny][nx] == '#') ? [x, y] : [nx, ny]
	})
}

/**
 * @param {[number, number][]} coords
 * @param {number} xLen
 * @param {number} yLen
 */
function coordsKey(coords, xLen, yLen) {
	let key = 0
	for (let [x, y] of coords) {
		key = (key * xLen + x) * yLen + y
	}
	if (!Number.isFinite(key)) {
		console.warn('overflow!!')
	}
	return key
}

/**
 * @param {[number, number][]} robots
 * @param {number} dist
 * @param {string[][]} map
 * @param {Map<number, number>} distMap
 */
function fillDistances(robots, dist, map, distMap) {
	let key = coordsKey(robots, map[0].length, map.length)
	if (distMap.get(key) <= dist) {
		return
	}
	distMap.set(key, dist)
	fillDistances(moveRobots(robots, -1, 0, map), dist + 1, map, distMap)
	fillDistances(moveRobots(robots, 1, 0, map), dist + 1, map, distMap)
	fillDistances(moveRobots(robots, 0, -1, map), dist + 1, map, distMap)
	fillDistances(moveRobots(robots, 0, 1, map), dist + 1, map, distMap)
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
	/** @type {Map<number, number>} */
	let distMap = new Map()
	let shelters = [...findPositions(map, 'S')]
	fillDistances(shelters, 0, map, distMap)
	let robots = [...findPositions(map, '@')]
	let instCount = distMap.get(coordsKey(robots, map[0].length, map.length))
	console.log(instCount)
	product *= instCount
}
writeOutput(product)
