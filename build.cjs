const fs=require('node:fs');
fs.rmSync('public',{recursive:true,force:true});fs.cpSync('html','public',{recursive:true});
for(const file of ['index.html','manifest.json','firebase-config.js','views','vendor'])fs.cpSync('src/'+file,'public/'+file,{recursive:true});
fs.copyFileSync('src/assets/scripts/app.js','public/assets/js/main.js');
// Content versions prevent old helpers surviving a Hosting deployment in browser caches.
const crypto=require('node:crypto');
let index=fs.readFileSync('public/index.html','utf8');
for(const asset of ['vendor/angularfire-helper.js','assets/js/main.js']){
 const hash=crypto.createHash('sha256').update(fs.readFileSync('public/'+asset)).digest('hex').slice(0,12);
 index=index.replace('src="'+asset+'"','src="'+asset+'?v='+hash+'"');
}
fs.writeFileSync('public/index.html',index);

fs.copyFileSync('src/robots.txt','public/robots.txt');
