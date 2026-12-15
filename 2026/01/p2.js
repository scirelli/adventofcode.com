#!/usr/bin/env node
/*
--- Part Two ---
That worked perfectly! The Elves quickly locate all the contraptions, apparatuses, and gizmos they need.
While they're loaded onto the train, you go to help the Elves looking for the remaining three types of things they need: thingamabobs, thingamajigs, and screws. One of the Elves vaguely recalls her grandfather complaining about how he had to walk all the way across the shed every time he needed a thingamajig, thingamabob, or a screw, since there were always so few containers of each.
This time, you'll need to identify the three least common IDs in the list. In the example list above, the three least common IDs are 45, 78, and 55; these multiply together to produce 193050.
Analyze your list of IDs again. What do you get if you multiply together the three IDs which appear least often?
*/
const readline = require('node:readline');
const { stdin: input} = require('node:process');
const rl = readline.createInterface({input});

Number.prototype.mod = function mod(d) {
	return ((this % d) + d) % d;
};

function mod(n, d) {
	return ((n % d) + d) % d;
}

rl.on('line', parseLine);
rl.on('close', calculate);




let result = 0;
let freq = [];

function parseLine(line) {
		let i = Number(line.trim());
		if( freq[i] === undefined ) freq[i] = 1; else freq[i]++;
}

function calculate() {
	let topCnt = 10000,
			topId  = [0,0,0];

	for(let t=0; t<3; t++) {
		for(let i=0; i<freq.length; i++) {
			if(freq[i] < topCnt) {
				topId[t] = i;
				topCnt = freq[i];
			}
		}
		freq[topId[t]] = topCnt = 10000;
	}

	console.log(topId.reduce((a,v)=>{
		return a*v;
	}, 1));
}
