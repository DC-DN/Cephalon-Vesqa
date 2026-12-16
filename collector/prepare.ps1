$ErrorActionPreference='Stop'
$version='1.0.4402.50'
Invoke-WebRequest "https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/$version/microsoft.web.webview2.$version.nupkg" -OutFile wv.zip -UseBasicParsing
if((Get-FileHash wv.zip).Hash -ne "CE932A5FC2E49A050839434EEC3D31F8FF0B7CB8E2FFCC79CB541B256F4B1F2B"){throw "SDK hash"}
Expand-Archive wv.zip wv -Force
$bin="wv/lib/net462"
$compiler="$env:WINDIR/Microsoft.NET/Framework64/v4.0.30319/csc.exe"
foreach($f in 'Scan44','Shorts44','Channels44'){
 if(Test-Path "$f.cs"){
 & $compiler /nologo /target:exe /platform:x64 /codepage:65001 "/out:$bin/$f.exe" "/reference:$bin/Microsoft.Web.WebView2.Core.dll" "/reference:$bin/Microsoft.Web.WebView2.WinForms.dll" "$f.cs"
 if($LASTEXITCODE){throw 'Build failed'}
 }
}

