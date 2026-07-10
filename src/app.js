const fs=require('fs');
const path=require('path');
const rl=require('readline').createInterface({input:process.stdin,output:process.stdout});
const dir='notes';
if(!fs.existsSync(dir))fs.mkdirSync(dir);
function menu(){
console.log('\n1.Create\n2.List\n3.Read\n4.Delete\n5.Exit');
rl.question('> ',a=>{
if(a==='1'){
rl.question('Title: ',t=>rl.question('Content: ',c=>{fs.writeFileSync(path.join(dir,t+'.md'),'# '+t+'\n\n'+c);console.log('Saved');menu();}));
}else if(a==='2'){
fs.readdirSync(dir).filter(f=>f.endsWith('.md')).forEach((f,i)=>console.log((i+1)+'. '+f));menu();
}else if(a==='3'){
rl.question('Filename: ',f=>{console.log(fs.readFileSync(path.join(dir,f),'utf8'));menu();});
}else if(a==='4'){
rl.question('Filename: ',f=>{fs.unlinkSync(path.join(dir,f));console.log('Deleted');menu();});
}else rl.close();
});
}
menu();