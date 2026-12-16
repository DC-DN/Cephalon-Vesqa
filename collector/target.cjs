const fs=require('fs'),cp=require('child_process')
const items=require('./items.json'),p=require('../catalog/queue.json').patches
const names=items.filter(x=>x.k===0).map(x=>x.n)
const covered=new Set(require('../catalog/builds.json').filter(b=>b.mods.length>=8&&p.some(v=>+v.patch===+b.patch)).map(x=>x.item))
for(const f of fs.readdirSync('catalog/web')){
 const {mf=[]}=JSON.parse(fs.readFileSync('catalog/web/'+f))
 for(const b of mf)if((b.youtubeUrl||b.creatorAttribution?.sourceUrl)&&p.some(v=>+v.patch===+b.gameVersion)&&b.configuration.variants[0].slots.length>=8)covered.add(b.equipmentName)
}
const targets=names.filter(n=>!["Sevagoth's Shadow","Excalibur Umbra"].includes(n)&&!names.includes(n+' Prime')&&!covered.has(n))
const after=new Date(Date.parse(p[2].date)-86400000).toISOString().slice(0,10)
function sec(t){return (t||'').split(':').reduce((a,n)=>60*a+Number(n),0)}
const text=x=>x?.simpleText||x?.runs?.map(y=>y.text).join('')||''
const clean=s=>' '+s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' '
function lookup(target,variant){
 const q=variant?'Warframe '+target+' guide steel path after:'+after:'Warframe '+target+' build after:'+after
 const raw=cp.execFileSync('curl',['-fsSL','--max-time','20','https://www.youtube.com/results?hl=en&search_query='+encodeURIComponent(q)],{encoding:'utf8',maxBuffer:8000000})
 const data=JSON.parse(raw.split('var ytInitialData = ')[1].split(';</script>')[0])
 const result=[]
 JSON.stringify(data,(key,v)=>{
 if(key!=='videoRenderer')return v
 const title=text(v.title),id=v.videoId,author=text(v.ownerText),seconds=sec(text(v.lengthText)),views=Number(text(v.viewCountText).replace(/\D/g,'')),channel=v.ownerText?.runs?.[0]?.navigationEndpoint?.browseEndpoint?.browseId
 const name=clean(target.replace(/ Prime$/,'').split(' & ')[0])
 if(!clean(title).includes(name)||!author||!/^[\w-]{11}$/.test(id)||!/^UC[\w-]{22}$/.test(channel)||!seconds||seconds>10800||seconds<20||result.some(x=>x.id===id))return v
 const chapters=(v.expandableMetadata?.expandableMetadataRenderer?.expandedContent?.horizontalCardListRenderer?.cards||[]).map(c=>c.macroMarkersListItemRenderer).filter(Boolean).map(c=>[sec(text(c.timeDescription)),text(c.title).slice(0,95)]).filter(([t])=>Number.isInteger(t)&&t<seconds)
 result.push({target,title:title.slice(0,180),id,author,seconds,views,channel,age:text(v.publishedTimeText),chapters})
 return v
 })
 return result
}
const out={}
async function main(){
 for(const target of targets){
 for(const variant of [true,false])try{out[target]=lookup(target,variant);console.log(target,out[target].length);if(out[target].length)break}catch(e){console.warn('Search failed',target,e.message.slice(0,80))}
 await new Promise(r=>setTimeout(r,700))
 }
 fs.writeFileSync('targets.json',JSON.stringify(out))
 if(!Object.values(out).flat().length)process.exitCode=1
}
main()

