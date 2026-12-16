// This doesn't work! (too slow, out of memory)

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
 */
function coordsKey(coords) {
	return JSON.stringify(coords)
}

/**
 * @param {[number, number][]} start
 * @param {[number, number][]} end
 * @param {string[][]} map
 */
function getDistance(start, end, map) {
	/** @type {{robots: [number, number][], dist: number}[]} */
	let queue = Array(10000000).fill(null)
	queue[0] = {robots: start, dist: 0}
	let qfront = 0, qback = 1
	/** @param {{robots: [number, number][], dist: number}} node */
	function qpush(node) {
		queue[qback] = node
		qback++
		qback %= queue.length
		if (qback == qfront) { throw Error('overflow!') }
	}

	/** @type {Map<string, number>} */
	let distMap = new Map()
	let endKey = coordsKey(end)
	while (qfront != qback) {
		let {robots, dist} = queue[qfront]
		qfront++
		qfront %= queue.length
		let key = coordsKey(robots)
		if (distMap.get(key) <= dist) {
			continue
		}
		distMap.set(key, dist)
		if (key == endKey) {
			return dist
		}
		qpush({robots: moveRobots(robots, -1, 0, map), dist: dist + 1})
		qpush({robots: moveRobots(robots, 1, 0, map), dist: dist + 1})
		qpush({robots: moveRobots(robots, 0, -1, map), dist: dist + 1})
		qpush({robots: moveRobots(robots, 0, 1, map), dist: dist + 1})
	}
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
	let robots = [...findPositions(map, '@')]
	let shelters = [...findPositions(map, 'S')]
	let instCount = getDistance(robots, shelters, map)
	product *= instCount
}
writeOutput(product)
