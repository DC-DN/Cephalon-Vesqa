const fs=require('fs'),cp=require('child_process')
const dir='catalog/', read=f=>JSON.parse(fs.readFileSync(dir+f+'.json','utf8').trim())
const save=(f,d)=>fs.writeFileSync(dir+f+'.json',JSON.stringify(d,null,1)+'\n')
const channels={Brozime:'UCJ6-So7ndDeeYdudPIbhCiA',kyaii:'UCZy6dztKYlf3et6OcwU47EQ',iFlynn:'UC8tk05xcd3D6iN8eh9FFOEQ',MHBlacky:'UCWT_Apn0qHyy_f_RFYYOGdQ',TheKengineer:'UCiED7CqmvQSsSHUiQ42EWbw',WarframeFlo:'UC2EycLGzdssyC2wfp-xBl6A',KeesieOilcorner:'UC2XRFiQJn61jlIczy7t9_ZA',Psiion_:'UCyoUetTxJRwZJFB4cWDa6Gg',NobuWasTaken:'UCG6HcGpPspoMq7fgN7YMPVQ',Weazel:'UCUFlEf704uaQuWUwYa6stfw',Agall:'UCm2UAri_OwNwjmMH1izvtow',Draklorn:'UC18_7Ui-oVnU3mgW3bNwnPA'}
function get(url){return cp.execFileSync('curl',['-fsSL','--retry','1','--max-time','15',url],{encoding:'utf8',maxBuffer:9000000})}
const q=read('queue'),items=require('./items.json')
function refresh(){
 const base='https://www.warframe.com/en/'
 const p=[...new Set(get(base+'patch-notes/pc').match(/patch-notes\/pc\/\d+-\d+-0\b/g))].slice(0,3).map(path=>({patch:path.split('/').pop().split('-').slice(0,2).join('.'),date:new Date(get(base+path).match(/<date class="date">([^<]+)/)[1]+' UTC').toISOString().slice(0,10)}))
 if(p.length!==3||p[0].date<q.patches[0].date||p.some((v,i)=>i&&v.date>p[i-1].date))throw Error('patch dates')
 q.patches=p
}
try{refresh()}catch(e){console.warn('::warning::Patch list unavailable, retaining previous dates')}
const since=q.patches[2].date
q.jobs=q.jobs.filter(x=>x.v.date>=since)
const known=new Set([...q.jobs.map(j=>j.v.id),...q.seen,...read('builds').map(b=>b.id)])
let feeds=0,added=0
for(const [author,channel] of Object.entries(channels)){
 try{
 const xml=get('https://www.youtube.com/feeds/videos.xml?channel_id='+channel)
 if(!xml.includes('<entry>'))throw Error('empty feed')
 feeds++
 for(const part of xml.split('<entry>').slice(1)){
 const field=k=>(part.split('<'+k+'>')[1]||'').split('</'+k+'>')[0].replaceAll('&amp;','&').replaceAll('&#39;',"'")
 const id=field('yt:videoId'),date=field('published').slice(0,10),title=field('title').slice(0,250)
 if(field('yt:channelId')!==channel||!/^[\w-]{11}$/.test(id)||known.has(id)||!/^\d{4}-\d\d-\d\d$/.test(date)||date<since||date>new Date().toISOString().slice(0,10))continue
 const chapters=[...field('media:description').matchAll(/(?:^|\n)[^\n\d]{0,8}(?:(\d+):)?(\d{1,2}):(\d{2})[^\n]*/g)].slice(0,60).map(a=>[Number(a[1]||0)*3600+Number(a[2])*60+Number(a[3]),a[0].trim().slice(0,110)])
 const relevant=/build|loadout|setup|modding|\bmods\b/i
 const topics=items.filter(i=>i.k===0&&(' '+title.toLowerCase().replace(/\W+/g,' ')+' ').includes(' '+i.n.toLowerCase()+' '))
 if(/devstream|dance edit|patch notes/i.test(title)||!(topics.length||relevant.test(title)||/warframe.*(?:guide|steel path)/i.test(title)||chapters.some(c=>relevant.test(c[1]))))continue
 const short=part.includes('/shorts/'+id)
 let seconds=short?60:0
 try{seconds=+get('https://www.youtube.com/watch?v='+id).match(/"lengthSeconds":"(\d+)"/)?.[1]||seconds}catch{}
 const times=new Set()
 for(const [t,label] of chapters)if(relevant.test(label))for(const n of [4,11,19])if(!seconds||t+n<seconds-2)times.add(t+n)
 if(!times.size)for(const t of seconds?Array.from({length:12},(_,i)=>3+i*Math.max(5,Math.floor(seconds/12))):[8,25,50,80,120,160,210,270,330,400,480,600])if(!seconds||t<seconds-1)times.add(t)
 const slots=[...times].filter(t=>t>0&&t<86400).slice(0,12)
 if(!slots.length)continue
 q.jobs.push({v:{id,date,title,author,seconds,chapters,short},times:slots,priority:topics.length?2:1})
 known.add(id);added++
 }
 }catch(e){console.warn('::warning::Feed unavailable '+author)}
}
q.jobs.sort((a,b)=>(a.attempts||0)-(b.attempts||0)||b.priority-a.priority||b.v.date.localeCompare(a.v.date))
save('queue',q)
console.log({feeds,added,pending:q.jobs.length})
if(!feeds)process.exitCode=1
