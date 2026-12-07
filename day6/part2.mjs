'use strict'

/**
 * @param {number} x
 * @param {number} y
 * @returns {[number, number]}
 */
function vec2(x, y) {
	return [x, y]
}

// Transformed light coords
let tv1 = vec2(47, 30) // (11, 20)
let tv2 = vec2(29, 59) // (10, 22)
let tv3 = vec2(56, 35) // (12, 20)
let findId = 2026

/**
 * @param {[number, number]} a
 * @param {[number, number]} b
 */
function add2([x1, y1], [x2, y2]) {
	return vec2(x1 + x2, y1 + y2)
}
/**
 * @param {[number, number]} a
 * @param {[number, number]} b
 */
function sub2([x1, y1], [x2, y2]) {
	return vec2(x1 - x2, y1 - y2)
}
/**
 * @param {[number, number]} v
 * @param {number} n
 */
function scale2([x, y], n) {
	return vec2(x * n, y * n)
}
/**
 * @param {[number, number]} a
 * @param {[number, number]} b
 */
function cross2([x1, y1], [x2, y2]) {
	return x1 * y2 - x2 * y1
}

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
		let nn2 = connections.get(n2)
		if (nn1.has(grid[y+1]?.[x-1]) || nn2?.has(grid[y-1]?.[x+1])) {
			putLight(x, y+1, n1)
			putLight(x+1, y, n2)
		} else {
			putLight(x, y+1, n2)
			putLight(x+1, y, n1)
		}
	}
}

let v1 = lightCoords.get(1)
let v2 = lightCoords.get(2)
let v3 = lightCoords.get(3)
let va = sub2(v2, v1)
let vb = sub2(v3, v1)
let tva = sub2(tv2, tv1)
let tvb = sub2(tv3, tv1)
let v2026 = lightCoords.get(findId)
let vc = sub2(v2026, v1)
// https://math.stackexchange.com/a/1452715
let acomp = cross2(vb, vc) / cross2(vb, va)
let bcomp = cross2(va, vc) / cross2(va, vb)
let tvc = add2(scale2(tva, acomp), scale2(tvb, bcomp))
let tv2026 = add2(tv1, tvc)
writeOutput(tv2026.join(','))
