f=require('fs');f.writeFileSync('/output/'+(p=f.globSync('/input/*')[0]).slice(7,-2)+'out',(''+f.readFileSync(p))
.replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))