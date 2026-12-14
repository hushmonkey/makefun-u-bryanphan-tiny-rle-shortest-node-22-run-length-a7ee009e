import{readFileSync,writeFileSync,readdirSync}from'fs'
const f=readdirSync('/input')[0],d=readFileSync('/input/'+f,'utf8').split('\n')
const o=[];for(let t=+d[0],i=1;i<=t;i++){let s=d[i],c=1,r='';for(let k=1;k<=s.length;k++)s[k]===s[k-1]?c++:(r+=c+s[k-1],c=1);o.push(r)}
writeFileSync('/output/'+f.replace('.in','.out'),o.join('\n'))
// rle