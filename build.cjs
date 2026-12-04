const fs=require('node:fs');
fs.rmSync('public',{recursive:true,force:true});fs.cpSync('html','public',{recursive:true});
for(const file of ['index.html','manifest.json','firebase-config.js','views','vendor'])fs.cpSync('src/'+file,'public/'+file,{recursive:true});
fs.copyFileSync('src/assets/scripts/app.js','public/assets/js/main.js');
