'use strict'

/**
 * @param {Map<number, Set<number>>} map
 * @param {number} id1
 * @param {number} id2
 */
function addNeighbor(map, id1, id2) {
	let set = map.get(id1)
	if (!set) {
		set = new Set()
		map.set(id1, set)
	}
	set.add(id2)
}

/** @type {Map<number, Set<number>>} */
let connections = new Map()

for (let line of readInput().trim().split('\n')) {
	let [idStr, connStr] = line.split('-', 2)
	let id1 = Number(idStr)
	for (let conn of connStr.split(',')) {
		let id2 = Number(conn)
		addNeighbor(connections, id1, id2)
		addNeighbor(connections, id2, id1)
	}
}

let gridSz = Math.sqrt(connections.size)
/** @type {number[][]} */
let grid = [...Array(gridSz + 1)].map(_ => Array(gridSz + 1))

let [corner] = connections.entries().find(([_, set]) => set.size == 2)
grid[0][0] = corner

for (let y = 0; y < gridSz; y++) {
	for (let x = 0; x < gridSz; x++) {
		let neighbors = new Set(connections.get(grid[y][x]))
		neighbors.delete(grid[y][x-1])
		neighbors.delete(grid[y-1]?.[x])
		let [n1, n2] = neighbors.values()
		if (!n1) { break } // opposite corner
		let nn1 = connections.get(n1)
		let nn2 = connections.get(n2)
		if (nn1.has(grid[y+1]?.[x-1]) || nn2?.has(grid[y-1]?.[x+1])) {
			grid[y+1][x] = n1
			grid[y][x+1] = n2
		} else {
			grid[y+1][x] = n2
			grid[y][x+1] = n1
		}
	}
}

let center = (gridSz - 1) / 2
writeOutput(grid[center][center])
