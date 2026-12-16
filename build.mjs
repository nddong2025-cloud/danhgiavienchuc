import {readFile,writeFile,mkdir,rm,cp} from 'node:fs/promises';
const list={prod:'prod.html',demo:'index.html',prodjs:'prod.js',demojs:'app.js',criteria:'criteria.js',styles:'styles.css',reportdata:'report-data.js',reportui:'report-ui.js',reportxlsx:'report-xlsx.js'};
const assets=Object.fromEntries(await Promise.all(Object.entries(list).map(async([k,v])=>[k,await readFile('web/'+v,'utf8')])));
const src=assets.criteria+'\n'+assets.reportdata+'\nconst assets='+JSON.stringify(assets)+';\n'+await readFile('worker/api.js','utf8');
await rm('dist',{recursive:true,force:true});await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});
await writeFile('dist/server/index.js',src);await cp('.openai/hosting.json','dist/.openai/hosting.json');await cp('drizzle','dist/drizzle',{recursive:true});
