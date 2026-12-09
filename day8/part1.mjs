'use strict'

let input = readInput()

let seed = /Seed: (\w+)/.exec(input)[1]
let passStart = parseInt(/Password start: (\d+)/.exec(input)[1], 10)
let passLen = parseInt(/Password length: (\d+)/.exec(input)[1], 10)

let str = seed
let n = 1
while (str.length < passStart + passLen) {
	str += [...str.slice(n - 1, n * 2 - 1)].reverse().join("")
	n++
}
writeOutput(str.slice(passStart - 1, passStart + passLen - 1))
