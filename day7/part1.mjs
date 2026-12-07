'use strict'

/**
	@typedef {{
		type: 'abs'
		name: string
		coord: [number, number]
	}} AbsoluteInstruction
	@typedef {{
		type: 'rel'
		name: string
		off: [number, number]
		from: string
	}} RelativeInstruction
	@typedef {{
		type: 'bet'
		name: string
		x: string
		y: string
	}} BetweenInstruction
	@typedef {AbsoluteInstruction | RelativeInstruction | BetweenInstruction} Instruction
*/

/**
 * @param {string} str
 * @returns {Instruction}
 */
function parseInstruction(str) {
	let absMatch = /(\w+) is at (\d+),(\d+)/.exec(str)
	if (absMatch) {
		return {type: 'abs', name: absMatch[1], coord: [Number(absMatch[2]), Number(absMatch[3])]}
	}
	let relMatch = /(\w+) is ([-+]\d+),([-+]\d+) from (\w+)/.exec(str)
	if (relMatch) {
		let x = Number(relMatch[2]), y = Number(relMatch[3])
		return {type: 'rel', name: relMatch[1], off: [x, y], from: relMatch[4]}
	}
	let betMatch = /(\w+) is between (\w+) and (\w+)/.exec(str)
	if (betMatch) {
		return {type: 'bet', name: betMatch[1], x: betMatch[2], y: betMatch[3]}
	}
}

/**
 * @param {Map<string, [number, number]>} locations
 * @param {Instruction} inst
 */
function resolveInstruction(locations, inst) {
	if (inst.type == 'abs') {
		locations.set(inst.name, inst.coord)
		return true
	}
	if (inst.type == 'rel') {
		let fromPos = locations.get(inst.from)
		if (fromPos) {
			let toX = fromPos[0] + inst.off[0], toY = fromPos[1] + inst.off[1]
			locations.set(inst.name, [toX, toY])
			return true
		}
		let toPos = locations.get(inst.name)
		if (toPos) {
			let fromX = toPos[0] - inst.off[0], fromY = toPos[1] - inst.off[1]
			locations.set(inst.from, [fromX, fromY])
			return true
		}
	}
	if (inst.type == 'bet') {
		let xLoc = locations.get(inst.x)
		let yLoc = locations.get(inst.y)
		let zLoc = locations.get(inst.name)
		if (xLoc && yLoc) {
			let zx = (xLoc[0] + yLoc[0]) / 2, zy = (xLoc[1] + yLoc[1]) / 2
			locations.set(inst.name, [zx, zy])
			return true
		}
		if (xLoc && zLoc) {
			let yx = zLoc[0] * 2 - xLoc[0], yy = zLoc[1] * 2 - xLoc[1]
			locations.set(inst.y, [yx, yy])
			return true
		}
		if (yLoc && zLoc) {
			let xx = zLoc[0] * 2 - yLoc[0], xy = zLoc[1] * 2 - yLoc[1]
			locations.set(inst.y, [xx, xy])
			return true
		}
	}
	return false
}

let instructions = readInput().trim().split('\n').map(parseInstruction)
/** @type {Map<string, [number, number]>} */
let locations = new Map()
while (!locations.has('SHOVEL')) {
	instructions = instructions.filter(inst => !resolveInstruction(locations, inst))
}
writeOutput(locations.get('SHOVEL').join(','))
