'use strict'

/**
 * @param {string} barcode
 * @param {number} numInst
 */
function testNumInst(barcode, numInst) {
	for (let i = 0; i < numInst; i++) {
		let exp = '?'
		for (let j = i; j < barcode.length; j += numInst) {
			let tst = barcode[j]
			if (exp == '?') {
				exp = tst
			} else if (tst != '?' && tst != exp) {
				return false
			}
		}
	}
	return true
}

let total = 0
for (let barcode of readInput().trim().split('\n')) {
	for (let numInst = 1; numInst <= barcode.length; numInst++) {
		if (testNumInst(barcode, numInst)) {
			total += numInst
			break
		}
	}
}
writeOutput(total)
