function parse(html){
 const data=Array.from(html.matchAll(/self\.__next_f\.push\((\[1,".*?"\])\)<\/script>/gs),m=>JSON.parse(m[1])[1]).join('')
 const key='"initialBuild":',idx=data.indexOf(key)
 if(idx<0)return null
 const s=data.slice(idx+key.length)
 let depth=0,quoted=false
 for(let i=0;i<s.length;i++){
 if(quoted&&s[i]==='\\'){i++;continue}
 if(s[i]==='"')quoted=!quoted
 if(quoted)continue
 if(s[i]==='{')depth++
 if(s[i]==='}'&&!--depth)return JSON.parse(s.slice(0,i+1))
 }
}
module.exports=parse
