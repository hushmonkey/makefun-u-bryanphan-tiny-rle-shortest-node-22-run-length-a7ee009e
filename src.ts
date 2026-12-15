// Readable source for the Tiny RLE encoder. The shipped entrypoint
// main.ts is the golfed one-line form of this logic.
const f = require('fs');
// First (only) .in file in /input.
const inp = f.readdirSync('/input')[0];
const src = f.readFileSync('/input/' + inp, 'utf8');
// Whole-text regex: skip the "T" header line, collapse each run of an
// identical character to "<count><char>", keep newlines between lines.
const body = src.replace(/^\d+\n|(.)\1*|\n/g, (m, c) =>
  c ? m.length + c : '\n'
);
// Drop the leading newline left by the removed header.
const out = body.slice(1);
f.writeFileSync('/output/' + inp.slice(0, -2) + 'out', out);
