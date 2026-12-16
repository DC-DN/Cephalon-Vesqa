const fs=require('node:fs'),assert=require('node:assert/strict')
const file='catalog/builds.json'
const current=JSON.parse(fs.readFileSync(file,'utf8'))
const batch=JSON.parse(Buffer.from(process.env.BATCH,'base64').toString('utf8'))
assert(Array.isArray(current)&&current.length>0&&Array.isArray(batch)&&batch.length<=20)
const key=x=>JSON.stringify([x.item,x.mods.map(m=>[m.name,m.rank]),x.arcanes])
const known=new Set(current.map(key))
const text=x=>typeof x==='string'&&x.trim().length>0&&x.length<220&&!/[<>\x00-\x1f]/.test(x)
const authors=new Set(['Brozime','kyaii','iFlynn','MHBlacky','TheKengineer','WarframeFlo','KeesieOilcorner','Psiion_','NobuWasTaken','Weazel','Agall','Draklorn'])
for(const x of batch){
 assert(x&&typeof x.id==='string'&&/^[a-zA-Z0-9_-]{11}$/.test(x.id)&&authors.has(x.author)&&text(x.item))
 assert(Number.isInteger(x.time)&&x.time>=0&&x.time<=99999&&typeof x.patch==='string'&&/^\d{1,3}\.\d{1,3}$/.test(x.patch))
 assert(x.reviewed===false&&['multi','pair'].includes(x.evidence))
 assert(Array.isArray(x.arcanes)&&x.arcanes.length<=2&&x.arcanes.every(text))
 assert(Array.isArray(x.mods)&&x.mods.length>=8&&x.mods.length<=12&&new Set(x.mods.map(m=>m.name)).size===x.mods.length)
 const mods=x.mods.map(({name,rank,type})=>{
   assert(text(name)&&Number.isInteger(rank)&&rank>=0&&rank<=10&&['','stance','exilus','aura'].includes(type))
   return {name,rank,type}
 })
 const signature=key(x)
 if(known.has(signature))continue
 known.add(signature)
 current.push({id:x.id,time:x.time,item:x.item,author:x.author,patch:x.patch,mods,arcanes:x.arcanes,helminth:[],reviewed:false,evidence:x.evidence})
}
const out=JSON.stringify(current,null,1)
assert(Buffer.byteLength(out)<2900000&&current.length<=2500)
console.log('Catalog size',current.length)
if(current.length!==JSON.parse(fs.readFileSync(file,'utf8')).length)fs.writeFileSync(file,out)

const queue=JSON.parse(fs.readFileSync('catalog/queue.json','utf8'))
const receipts=JSON.parse(process.env.RECEIPTS||'[]')
assert(Array.isArray(receipts)&&receipts.length<=3)
for(const {id,ok} of receipts){
 const j=queue.jobs.find(x=>x.v.id===id)
 if(!j)continue
 assert(typeof ok==='boolean')
 if(ok){queue.seen.push(id);queue.jobs=queue.jobs.filter(x=>x!==j)}
 else{j.attempts=(j.attempts||0)+1;queue.jobs=queue.jobs.filter(x=>x!==j);if(j.attempts<4)queue.jobs.push(j);else{(queue.failed??=[]).push(j);queue.seen.push(id)}}
}
if(receipts.length)fs.writeFileSync('catalog/queue.json',JSON.stringify(queue,null,1)+'\n')

