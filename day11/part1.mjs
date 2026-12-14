'use strict'

let acc = 2026
for (let inst of readInput().trim().split('\n')) {
	let match
	if (match = /(.+) if acc < (-?\d+)/.exec(inst)) {
		if (acc >= Number(match[2])) {
			continue
		}
		inst = match[1]
	}
	if (match = /(.+) if acc > (-?\d+)/.exec(inst)) {
		if (acc <= Number(match[2])) {
			continue
		}
		inst = match[1]
	}
	if (match = /acc = acc \+ (-?\d+)/.exec(inst)) {
		acc += Number(match[1])
	}
	if (match = /acc = (-?\d+) - acc/.exec(inst)) {
		acc = Number(match[1]) - acc
	}
}
writeOutput(acc)
