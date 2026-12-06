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
		connections.set(id1, set)
	}
	set.add(id2)
}

/**
 * @param {Map<number, Set<number>>} connections
 * @param {number[][]} grid
 * @param {number} x
 * @param {number} y
 */
function resolveLight(connections, grid, x, y) {
	let neighbors = new Set(connections.get(grid[y][x]))
	neighbors.delete(grid[y][x-1])
	neighbors.delete(grid[y-1]?.[x])
	let [n1, n2] = neighbors.values()
	if (!n1) { return } // opposite corner
	let nn1 = connections.get(n1)
	if (nn1.has(grid[y+1]?.[x-1]) || !nn1.has(grid[y-1]?.[x+1])) {
		grid[y+1][x] = n1
		grid[y][x+1] = n2
	} else {
		grid[y+1][x] = n2
		grid[y][x+1] = n1
	}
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

let center = (gridSz - 1) / 2
for (let y = 0; y < gridSz; y++) {
	for (let x = 0; x < gridSz; x++) {
		resolveLight(connections, grid, x, y)
	}
}
writeOutput(grid[center][center])
