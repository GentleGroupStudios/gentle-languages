import fs from 'node:fs';
const fams = ['Fraunces:opsz,wght@9..144,400;9..144,600;9..144,800','Nunito:wght@400;600;800','Young+Serif','Figtree:wght@400;600;800','Fredoka:wght@400;500;600;700','Lexend:wght@300;400;600'];
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';
let out='';
for (const f of fams){
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${f}&display=block`,{headers:{'User-Agent':UA}})).text();
  const blocks = css.split('/*').slice(1);
  for (const b of blocks){
    const subset=b.slice(0,b.indexOf('*/')).trim();
    if(!['latin','latin-ext'].includes(subset)) continue;
    const m=b.match(/url\((.*?)\)/); const buf=Buffer.from(await (await fetch(m[1])).arrayBuffer());
    out += b.slice(b.indexOf('@font-face')).replace(m[1],'data:font/woff2;base64,'+buf.toString('base64'))+'\n';
  }
  console.log('ok',f);
}
fs.writeFileSync('scratch/concepts/fonts/fonts.css',out);
