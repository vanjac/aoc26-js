'use strict'

/**
	@typedef {{
		type: 'append'
		a: number
	}} AppendButton
	@typedef {{
		type: 'mult'
		a: number
	}} MultiplyButton
	@typedef {{
		type: 'div'
		a: number
	}} DivideButton
	@typedef {{
		type: 'repl'
		a: number
		b: number
	}} ReplaceButton
	@typedef {{
		type: 'oct'
	}} OctalButton
	@typedef {{
		type: 'bksp'
	}} BackspaceButton
	@typedef {
		AppendButton | MultiplyButton | DivideButton | ReplaceButton | OctalButton | BackspaceButton
	} Button
*/

/**
 * @param {string} str
 * @returns {Button}
 */
function parseButton(str) {
	let appendMatch = /\[(\d)\]/.exec(str)
	if (appendMatch) {
		return {type: 'append', a: Number(appendMatch[1])}
	}
	let multMatch = /\[\*(\d+)\]/.exec(str)
	if (multMatch) {
		return {type: 'mult', a: Number(multMatch[1])}
	}
	let divMatch = /\[\/(\d+)\]/.exec(str)
	if (divMatch) {
		return {type: 'div', a: Number(divMatch[1])}
	}
	let replMatch = /\[(\d)->(\d)\]/.exec(str)
	if (replMatch) {
		return {type: 'repl', a: Number(replMatch[1]), b: Number(replMatch[2])}
	}
	let octMatch = /\[oct\]/.exec(str)
	if (octMatch) {
		return {type: 'oct'}
	}
	let bkspMatch = /\[bksp\]/.exec(str)
	if (bkspMatch) {
		return {type: 'bksp'}
	}
}

/**
 * @param {number} num
 * @param {Button} btn
 * @returns {number}
 */
function pressButton(num, btn) {
	switch (btn.type) {
		case 'append':
		return num * 10 + btn.a
		case 'mult':
		return num * btn.a
		case 'div':
		return Math.floor(num / btn.a)
		case 'repl':
		return Number(String(num).replaceAll(String(btn.a), String(btn.b)))
		case 'oct':
		return Number(num.toString(8))
		case 'bksp':
		return Math.floor(num / 10)
	}
}

/**
 * @param {Set<number>} set
 * @param {Button[]} buttons
 * @param {number} curVal
 * @param {number} numPress
 */
function addReachable(set, buttons, curVal, numPress) {
	set.add(curVal)
	if (numPress == 0) {
		return
	}
	for (let btn of buttons) {
		addReachable(set, buttons, pressButton(curVal, btn), numPress - 1)
	}
}

let buttons = readInput().trim().split(' ').map(parseButton)
/** @type {Set<number>} */
let reachable = new Set()
addReachable(reachable, buttons, 0, 3)
let sum = reachable.values().reduce((s, a) => s + a, 0)
writeOutput(sum)
