'use strict'

let ranges = [[2026, 2026]]
for (let inst of readInput().trim().split('\n').reverse()) {
	let add = null, rsb = null, lt = null, gt = null
	let match
	if (match = /(.+) if acc < (-?\d+)/.exec(inst)) {
		lt = Number(match[2])
		inst = match[1]
	} else if (match = /(.+) if acc > (-?\d+)/.exec(inst)) {
		gt = Number(match[2])
		inst = match[1]
	}
	if (match = /acc = acc \+ (-?\d+)/.exec(inst)) {
		add = Number(match[1])
	} else if (match = /acc = (-?\d+) - acc/.exec(inst)) {
		rsb = Number(match[1])
	}
	let newRanges = []
	for (let [a, b] of ranges) {
		let pa = a, pb = b
		if (add != null) {
			pa -= add
			pb -= add
		} else if (rsb != null) {
			pa = rsb - b
			pb = rsb - a
		}
		if (lt != null) {
			if (pa < lt) {
				newRanges.push([pa, Math.min(pb, lt - 1)])
			}
			if (b >= lt) {
				newRanges.push([Math.max(a, lt), b])
			}
		} else if (gt != null) {
			if (pb > gt) {
				newRanges.push([Math.max(pa, gt + 1), pb])
			}
			if (a <= gt) {
				newRanges.push([a, Math.min(b, gt)])
			}
		} else {
			newRanges.push([pa, pb])
		}
	}

	newRanges.sort(([a1], [a2]) => a1 - a2)
	ranges = []
	for (let [a, b] of newRanges) {
		let last = ranges[ranges.length - 1]
		if (last) {
			let [_, lb] = last
			if (b <= lb) {
				continue
			} else if (a <= lb + 1) {
				last[1] = b
				continue
			}
		}
		ranges.push([a, b])
	}
}
let sum = ranges.reduce((s, [a, b]) => s + b - a + 1, 0)
writeOutput(sum)
