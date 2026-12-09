'use strict'

let input = readInput()

let seed = /Seed: (\w+)/.exec(input)[1]
let passStart = parseInt(/Password start: (\d+)/.exec(input)[1], 10)
let passLen = parseInt(/Password length: (\d+)/.exec(input)[1], 10)

passStart += 100000000000000

/**
 * @param {string} seed
 * @param {number} i
 */
function getPassChar(seed, i) {
	while (i >= seed.length) {
		// quadratic formula (actually n - 1)
		let n = Math.floor((-1 + Math.sqrt(1 + 8 * (i - seed.length))) / 2)
		let dstStart = seed.length + n * (n + 1) / 2 // start of nth appended substring
		i = n * 2 - (i - dstStart)
	}
	return seed[i]
}

let password = ''
for (let i = 0; i < passLen; i++) {
	password += getPassChar(seed, passStart - 1 + i)
}
writeOutput(password)
