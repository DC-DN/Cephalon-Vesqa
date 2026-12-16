using System;
using System.Windows.Forms;
using Microsoft.Web.WebView2.WinForms;
class Player41{
 [STAThread] static void Main(string[] args){
 bool acquired;
 using(var gate=new System.Threading.Mutex(true,@"Local\VesqaVideoWorker44",out acquired)){
 if(!acquired){Console.Error.WriteLine("Video tarayıcısı kullanımda. İstek sırada kalacak.");Environment.ExitCode=75;return;}
 System.IO.Directory.CreateDirectory("cache");
 System.IO.FileStream lease;
 try{lease=System.IO.File.Open("cache/video44.lock",System.IO.FileMode.OpenOrCreate,System.IO.FileAccess.ReadWrite,System.IO.FileShare.None);}
 catch(System.IO.IOException){Console.Error.WriteLine("Tarama klasörü kullanımda.");Environment.ExitCode=75;return;}
 using(lease){
 var f=new Form{Width=1400,Height=850,ShowInTaskbar=false,StartPosition=FormStartPosition.Manual,Left=-4000};
 var v=new WebView2{Dock=DockStyle.Fill,CreationProperties=new CoreWebView2CreationProperties{UserDataFolder=System.IO.Path.GetFullPath("cache/playback44")}};
 f.Controls.Add(v);
 f.Shown+=async delegate{
 for(int attempt=0;attempt<3;attempt++){
 try{
 await v.EnsureCoreWebView2Async(null);
 v.CoreWebView2.IsMuted=true;
 foreach(string a in args){
 if(a.StartsWith("@")){
 string[] parts=a.Split('/');
 v.CoreWebView2.Navigate("https://www.youtube.com/"+a+"?hl=en");
 await System.Threading.Tasks.Task.Delay(4200);
 string prior="";int steady=0;
 for(int round=0;round<14;round++){
 string data=await v.ExecuteScriptAsync(@"[...document.querySelectorAll('a[href]')].filter(a=>/^\/(watch\?v=|shorts\/)/.test(a.getAttribute('href'))).map(a=>[a.getAttribute('href'),a.title||a.innerText||a.getAttribute('aria-label')||'',a.closest('ytd-rich-item-renderer')?.innerText?.slice(-120)])");
 System.IO.File.WriteAllText("cache/"+parts[0]+"-"+parts[1]+".json",data);
 if(data==prior)steady++;else steady=0;
 if(steady>=2||data.Contains("5 months ago")||data.Contains("1 year ago"))break;
 prior=data;
 await v.ExecuteScriptAsync("window.scrollTo(0,document.documentElement.scrollHeight)");
 await System.Threading.Tasks.Task.Delay(1700);
 }
 Console.WriteLine(a+" "+prior.Length);
 continue;
 }
 var entry=a.Split(':');
 v.CoreWebView2.Navigate("https://www.youtube.com/watch?v="+entry[0]+"&t="+entry[1]+"s");
 await System.Threading.Tasks.Task.Delay(2700);
 for(int j=0;j<14;j++){
 if(await v.ExecuteScriptAsync("(()=>{let p=document.querySelector('#movie_player'),x=document.querySelector('video');if(!p||!x)return false;if(p.classList.contains('ad-showing')||!(x.duration>1)||!x.readyState){x.play().catch(()=>{});return false}return true})()")=="true")break;
 await System.Threading.Tasks.Task.Delay(1000);
 }
 for(int i=1;i<entry.Length;i++){
 await v.ExecuteScriptAsync("(()=>{let x=document.querySelector('#movie_player video');if(!x)return;x.play().catch(()=>{});x.currentTime="+entry[i]+";document.querySelector('#movie_player').style.cssText='position:fixed;inset:0;z-index:99999;width:100vw;height:100vh';let style=document.createElement('style');style.textContent='body *{visibility:hidden!important}#movie_player,#movie_player video,#movie_player .html5-video-container{visibility:visible!important}';document.head.append(style);window.dispatchEvent(new Event('resize'))})()");
 await System.Threading.Tasks.Task.Delay(1600);
 Console.WriteLine(a+" "+await v.ExecuteScriptAsync("(()=>{let x=document.querySelector('video');return [x?.currentTime,x?.readyState,x?.videoWidth,window.ytInitialPlayerResponse?.playabilityStatus?.status,window.ytInitialPlayerResponse?.playabilityStatus?.reason,document.querySelector('.ytp-error-content-wrap')?.innerText?.slice(0,180),document.title]})()"));
 if(await v.ExecuteScriptAsync("(()=>{let x=document.querySelector('#movie_player video');return location.hostname==='www.youtube.com'&&new URL(location.href).searchParams.get('v')==='"+entry[0]+"'&&!document.querySelector('.ad-showing')&&x?.readyState>=2&&Math.abs(x.currentTime-"+entry[i]+")<4})()")!="true")continue;
 using(var file=System.IO.File.Create("cache/frame"+entry[0]+"-"+entry[i]+".png"))await v.CoreWebView2.CapturePreviewAsync(Microsoft.Web.WebView2.Core.CoreWebView2CapturePreviewImageFormat.Png,file);
 }
 }
 break;
 }catch(Exception ex){
 string msg=DateTime.UtcNow.ToString("o")+" "+System.IO.Path.GetFileName(Application.ExecutablePath)+" "+ex.ToString();
 Console.Error.WriteLine(msg);
 try{System.IO.File.AppendAllText("cache/worker44.log",msg+Environment.NewLine);}catch(System.IO.IOException){}catch(UnauthorizedAccessException){}
 if(ex.HResult!=unchecked((int)0x800700AA)||attempt==2){Environment.ExitCode=1;break;}
 } await System.Threading.Tasks.Task.Delay(1500*(attempt+1));
 }
 f.Close();
 };
 Application.Run(f);
 }
 }
 }
}





