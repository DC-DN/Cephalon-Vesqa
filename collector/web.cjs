const fs=require('fs'),cp=require('child_process'),parse=require('./parse.cjs')
const items=require('./items.json'),versions=require('../catalog/queue.json').patches.map(p=>p.patch)
const dir='catalog/web/'
fs.mkdirSync(dir,{recursive:true})
const slug=i=>i.p.split('/').at(-2)
const valid=p=>versions.some(v=>+p===+v)
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const name=x=>String(x||'').slice(0,180)
const keyOk=k=>/^[a-z0-9]{20,32}$/.test(k)
function get(path){return cp.execFileSync('curl',['-fsSL','--max-time','12','https://masteryfoundry.com/en/builds/'+path],{encoding:'utf8',maxBuffer:3500000})}
function compact(b){
 const c=b.configuration,o=c.editorOptions||{},a=b.creatorAttribution
 const slots=c.variants[0].slots.filter(s=>s.mod).map(s=>({mod:{localizedName:name(s.mod.localizedName)},rank:s.rank,slotType:name(s.slotType)}))
 if(slots.length<6||slots.length>12||slots.some(s=>!s.mod.localizedName||!Number.isInteger(s.rank)||s.rank<0||s.rank>10))return
 const patch=b.gameVersion?.match(/\d+(?:\.\d+)?/)?.[0]
 if(!valid(patch))return
 const loadoutLinks=(c.loadoutLinks||[]).filter(s=>s.slot.startsWith('ability-weapon-')&&keyOk(s.linkedBuildId)).map(s=>({equipment:{localizedName:name(s.equipment.localizedName)},slot:name(s.slot),linkedBuildId:s.linkedBuildId}))
 const editorOptions={arcanes:{A:(o.arcanes?.A||[]).filter(Boolean).map(x=>({localizedName:name(x.localizedName),rank:x.rank}))},helminthAbilities:{A:(o.helminthAbilities?.A||[]).map(x=>x&&({englishName:name(x.englishName)}))},archonShards:(o.archonShards||[]).filter(Boolean).map(x=>({shardId:x.shardId,effectId:x.effectId,tauforged:!!x.tauforged}))}
 return {id:b.id,equipmentName:name(b.equipmentName),gameVersion:patch,authorName:name(b.authorName),creatorAttribution:a&&{creatorName:name(a.creatorName),sourceUrl:name(a.sourceUrl)},youtubeUrl:name(b.youtubeUrl),title:name(b.title),configuration:{loadoutLinks,editorOptions,variants:[{slots}]}}
}
async function foundry(i){
 const text=get(slug(i))
 if(!text.includes('Mastery Foundry'))throw Error('index')
 const keys=[...new Set([...text.matchAll(/href="\/en\/builds\/published\/([a-z0-9]{20,32})"/g)].map(m=>m[1]))].slice(0,5)
 const builds=[]
 for(const k of keys){
 await sleep(500)
 const b=parse(get('published/'+k))
 if(b?.id!==k)throw Error('build')
 const x=compact(b)
 if(x&&x.equipmentName===i.n){builds.push(x)
 for(const link of x.configuration.loadoutLinks)if(!keys.includes(link.linkedBuildId)&&keys.length<9)keys.push(link.linkedBuildId)
 }else if(x&&builds.some(y=>y.configuration.loadoutLinks.some(l=>l.linkedBuildId===k)))builds.push(x)
 }
 return builds
}
async function over(page,i){
 const url='https://overframe.gg'+i.p+'?patch='+Number(versions[2])
 const resp=await page.goto(url,{waitUntil:'domcontentloaded',timeout:18000})
 if(resp.status()>=400)throw Error('HTTP '+resp.status())
 await page.waitForSelector('option',{state:'attached',timeout:12000})
 await page.waitForTimeout(1800)
 return page.evaluate(versions=>{
 const list=[...document.links].filter(a=>a.origin===location.origin&&/^\/build\/\d+\//.test(a.pathname)&&a.querySelector('dd'))
 if(!list.length&&!/No builds found/i.test(document.body.innerText))throw Error('rows')
 const rows=list.map(a=>{
 const tags=[...a.querySelectorAll('li')].map(x=>x.textContent.trim()),patch=tags.join(' ').match(/\d+\.\d+/)?.[0],forma=tags.find(t=>/forma/i.test(t))||''
 const spans=[...a.querySelectorAll('p span')].map(x=>x.textContent.trim())
 return {title:a.querySelector('h3,h4,h2')?.textContent.trim(),author:spans.at(-1),item:a.querySelector('img')?.alt||spans[0]?.split(' · ')[0],path:a.pathname,patch,version:+patch,votes:+a.querySelector('dd').textContent.replace(/\D/g,''),cost:parseInt(forma)>=0?parseInt(forma):999,set:/loadout/i.test(forma)}
 }).filter(r=>r.title&&r.author&&versions.some(v=>+v===+r.patch))
 return rows.slice(0,25)
 },versions)
}
async function sitemap(){
 const xml=cp.execFileSync('curl',['-fsSL','--max-time','18','https://masteryfoundry.com/sitemap/published.xml'],{encoding:'utf8',maxBuffer:3000000})
 const keys=[...new Set([...xml.matchAll(/\/en\/builds\/published\/([a-z0-9]{20,32})</g)].map(m=>m[1]))]
 if(!keys.length)throw Error('No published pages')
 const builds=[]
 for(const k of keys.slice(0,80)){
 try{
 await sleep(650)
 const b=parse(get('published/'+k))
 if(b?.id!==k)throw Error('id')
 const x=compact(b)
 if(x)builds.push(x)
 }catch(e){console.warn('::warning::Skipped published build '+k)}
 }
 for(const i of items){
 const own=builds.filter(x=>x.equipmentName===i.n)
 if(!own.length)continue
 const file=dir+slug(i)+'.json',data=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):{item:i.n}
 const links=own.flatMap(x=>x.configuration.loadoutLinks.map(y=>y.linkedBuildId))
 data.mf=[...new Map([...own,...builds.filter(x=>links.includes(x.id)),...(data.mf||[]).filter(x=>valid(x.gameVersion)&&keys.includes(x.id))].map(x=>[x.id,x])).values()].slice(0,20)
 fs.writeFileSync(file,JSON.stringify({...data,versions},null,1)+'\n')
 }
 console.log('Sitemap',keys.length,'Current',builds.length)
 return builds.length
}
async function main(){
 const first=['brysko','ash-prime','gauss-prime','dagath','atlas','harrow-prime']
 const order=[...new Set([...first,...items.filter(i=>i.k===0).map(slug)])]
 const turn=Math.floor(Date.now()/21600000)
 const take=(a,n)=>a.length?Array.from({length:n},(_,i)=>a[(turn*n+i)%a.length]):[]
 const extra=items.filter(i=>i.k!==0)
 const frames=order.map(s=>items.find(i=>slug(i)===s)).filter(Boolean)
 const todo=[...new Set([...frames.filter(i=>!fs.existsSync(dir+slug(i)+'.json')).slice(0,12),...take(frames,12),...take(extra,12)])]
 let browser,page,mf=0,of=0,builds=0,errors=0
 try{
 const {chromium}=require('playwright-core')
 browser=await chromium.launch({channel:'chrome',headless:true})
 page=await browser.newPage()
 await page.route('**/*',r=>['media','image','font'].includes(r.request().resourceType())?r.abort():r.continue())
 }catch(e){console.warn('::warning::Chrome '+e.message.slice(0,100))}
 for(const i of todo){
 const f=dir+slug(i)+'.json',data=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{item:i.n}
 try{data.mf=await foundry(i);mf++;builds+=data.mf.length}catch(e){console.warn('::warning::Foundry '+slug(i)+' '+e.message.slice(0,80))}
 if(page&&errors<2)try{data.rows=await over(page,i);of++}catch(e){errors++;console.warn('::warning::Overframe '+slug(i)+' '+e.message.slice(0,100))}
 if(data.rows||data.mf)fs.writeFileSync(f,JSON.stringify({...data,versions},null,1)+'\n')
 await sleep(600)
 }
 await browser?.close()
 try{builds+=await sitemap()}catch(e){console.warn('::warning::Sitemap unavailable')}
 console.log({mf,builds,of})
 if(!mf&&!of&&!builds)process.exitCode=1
}
if(require.main===module)main().catch(e=>{console.error(e);process.exit(1)})
module.exports={compact,foundry}
