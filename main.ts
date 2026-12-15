const f=require('fs'),i='/input/'+f.readdirSync('/input')[0];f.writeFileSync('/output/'+i.slice(7,-2)+'out',f.readFileSync(i).toString().replace(/^\d+\n|(.)\1*|\n/g,(m,a)=>a?m.length+a:'\n').slice(1))
// golfed entrypoint; readable source in src.ts
