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
let grid = [...Array(gridSz)].map(_ => Array(gridSz))
/** @type {Map<number, [number, number]>} */
let lightCoords = new Map()

/**
 * @param {number} x
 * @param {number} y
 * @param {number} id
 */
function putLight(x, y, id) {
	if (id != null) {
		grid[y][x] = id
		lightCoords.set(id, [x, y])
	}
}

let [corner] = connections.entries().find(([_, set]) => set.size == 2)
putLight(0, 0, corner)

for (let y = 0; y < gridSz; y++) {
	for (let x = 0; x < gridSz; x++) {
		let neighbors = new Set(connections.get(grid[y][x]))
		neighbors.delete(grid[y][x-1])
		neighbors.delete(grid[y-1]?.[x])
		let [n1, n2] = neighbors.values()
		if (!n1) { break } // opposite corner
		let nn1 = connections.get(n1)
		if (nn1.has(grid[y+1]?.[x-1]) || !nn1.has(grid[y-1]?.[x+1])) {
			putLight(x, y+1, n1)
			putLight(x+1, y, n2)
		} else {
			putLight(x, y+1, n2)
			putLight(x+1, y, n1)
		}
	}
}

// TODO: input-specific
let [x1, y1] = lightCoords.get(1)
let [lx, ly] = lightCoords.get(2026)
let mx = 47 + lx - x1
let my = 30 - ly + y1
writeOutput(`${mx},${my}`)
