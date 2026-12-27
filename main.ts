import $ from"fs";
const{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,n=$.readdirSync(i)[0],t=$.readFileSync(i+"/"+n)+"";$.writeFileSync(o+"/"+n.slice(0,-2)+"out",t.replace(/[^\n]*/g,l=>[...l].reverse().join``)+(t&&t.at(-1)!="\n"?"\n":""));
