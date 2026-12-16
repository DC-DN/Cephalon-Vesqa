<p align="center"><img src="docs/vesqa.png" width="86" alt="VSQ"></p>

<h1 align="center">Cephalon Vesqa · BETA</h1>

<p align="center">Warframe için Türkçe oyun içi yardımcı<br>Relik fiyatları, market ilanları, buildler ve oyun rehberleri</p>

<p align="center"><strong><a href="https://github.com/DC-DN/Cephalon-Vesqa/releases/latest/download/CephalonVesqa.exe">Windows için indir (64 bit)</a></strong> · <a href="https://github.com/DC-DN/Cephalon-Vesqa/releases/latest">Sürüm notları</a> · <a href="https://github.com/DC-DN/Cephalon-Vesqa/issues">Sorun bildir</a></p>

## İlk kurulum

1. [CephalonVesqa.exe](https://github.com/DC-DN/Cephalon-Vesqa/releases/latest/download/CephalonVesqa.exe) dosyasını indir. Tek başına bu dosya yeterli. Yazma iznin olan kalıcı bir klasöre taşı.
2. Warframe’i **Türkçe** ve tercihen **kenarlıksız tam ekran** modunda aç. Steam veya Epic Games kullanabilirsin.
3. **CephalonVesqa.exe** dosyasını çalıştır. Vesqa oyunu algıladığında 10 saniyelik geri sayım başlar. Uygulama ardından Windows’un gizli simgelerine küçülür.
4. Oyun ön plandayken ilk kullanım turu açılır. **Tamamlandı** ile bitir veya **Sonra devam et** ile bir sonraki açılışa ertele.
5. Oyun içinde **Ctrl + Q** ile arayüzü açıp kapat. Kısayolu değiştirmek için sağ üstteki kaleme tıkla.

> **Gereksinimler**  
> Windows 10 veya 11 x64, .NET Framework 4.8, Windows PowerShell 5.1, [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/), Windows Türkçe optik karakter tanıma (OCR) bileşeni ve internet bağlantısı. Windows görüntü dilini değiştirmeden Türkçe dil bileşenlerini ekleyebilirsin.

## Oyun sırasında

| Özellik | Nasıl kullanılır? |
| --- | --- |
| Relik ödülleri | Görev başında veya devamında bir relik seç. Vesqa olası ödüllerin Ducat ve Platinum değerlerini gösterir. Görev sonundaki ödül kartları da otomatik okunur. |
| Market Araması | Türkçe Prime parça adı veya İngilizce eşya adı yaz. Satıcıları ya da alıcıları filtrele. **Mesajı kopyala** düğmesiyle hazırlanan teklifi oyun sohbetine yapıştır, kontrol et ve gönder. |
| Market Hesabım | warframe.market hesabına giriş yaparak ilanlarını yönet. |
| Buildler | Ekipmanı seç. Güncel dizilimleri, modları, kullanım önerilerini ve neden işe yaradıklarını incele. |
| Nasıl Yapılır? | “Kavat nasıl edinirim?” gibi sorular sor. Türkçe yanıtları ve kaynaklarını incele. |

![Vesqa Buildler sekmesinde Banshee Prime için örnek sonuçlar](docs/buildler.png)

<details>
<summary>İlk kullanım turunu göster</summary>

![Market mesajı kopyalama adımı](docs/tur.png)

</details>

## Güncellemeler

Vesqa açılışta bu deponun en son yayınını denetler. Daha yeni bir sürüm varsa güncelleme imzasını ve dosyanın SHA-256 özetini doğrular, güncellemeyi uygular ve yeniden başlar. Uygulama açıkken 30 dakikada bir kontrol yapar ve yeni sürüm bulunduğunda bildirim gösterir.

**Daha önce elden EXE aldıysan** gizli simgelerde Vesqa’ya sağ tıkla, **Güncellemeleri denetle** seçeneğine bas. Depo adresi sorulursa `https://github.com/DC-DN/Cephalon-Vesqa` yaz. Bu seçenek yoksa eski Vesqa’yı kapat ve yukarıdaki indirme bağlantısından yeni EXE’yi al.

Build taraması uygulama güncellemelerinden bağımsızdır. Arka planda altı saatte bir çalışır, internet ve işlemci kullanabilir.

## Sorun giderme

- **Relik fiyatları görünmüyor.** Oyun ön plandayken **F8** ile tekrar tara. Ödül isimlerinin üzerine gelen bilgi kutusunu kaldır. Türkçe OCR bileşenini ve oyun dilini kontrol et.
- **Arayüz açılmıyor.** WebView2 Runtime kurulumunu kontrol et. Kısayol başka bir uygulamayla çakışıyorsa gizli simgelerden **Kısayolu değiştir** seçeneğini kullan.
- **Windows yayıncıyı doğrulayamıyor.** BETA sürümünde Windows yayıncı sertifikası bulunmuyor. İndirme kaynağını kontrol et. Dosyanın SHA-256 özetini sürüm notlarıyla karşılaştırabilirsin.
- **Yanlış eşleşme gördün.** [Sorun bildirirken](https://github.com/DC-DN/Cephalon-Vesqa/issues/new) sürümü, ekran çözünürlüğünü, arayüz ölçeğini ve tema adını belirt. Görsel paylaşırsan kişisel bilgilerini gizle.

## Veri kullanımı ve kaynaklar

Vesqa relik adlarını ve ödülleri Windows OCR ile ekrandan okur. Oyun dosyalarını değiştirmez. Ayarları, WebView2 profilini ve önbelleği Windows kullanıcı hesabında saklar. İlanlar için warframe.market, dizilimler için Overframe, Mastery Foundry ve YouTube, rehberler için [Warframe Wiki](https://wiki.warframe.com/) ve çeviri hizmetleriyle bağlantı kurar. Serbest arama ve çeviride sorgu metni dış hizmetlere gönderilebilir.

Fiyatlar ilanlara dayanır ve değişebilir. OCR ve otomatik Türkçe açıklamalar hata içerebilir. Takas öncesinde eşya adını ve fiyatı doğrula.

Warframe Wiki içeriklerinin Türkçe uyarlamaları [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/) kapsamındadır. Vesqa bağımsız bir topluluk projesidir. Digital Extremes veya warframe.market ile resmî bağlantısı yoktur.

**By Carnage**
