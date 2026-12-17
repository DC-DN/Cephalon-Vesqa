<p align="center"><img src="docs/vesqa.png" width="86" alt="VSQ"></p>

<h1 align="center">Cephalon Vesqa · BETA</h1>

<p align="center">Warframe için Türkçe oyun içi yardımcı<br>Relik fiyatları, market ilanları, buildler ve oyun rehberleri</p>

<p align="center"><strong><a href="https://github.com/DC-DN/Cephalon-Vesqa/releases/latest/download/CephalonVesqa.exe">Windows için indir (64 bit)</a></strong> · <a href="https://github.com/DC-DN/Cephalon-Vesqa/releases/latest">Sürüm notları</a> · <a href="https://github.com/DC-DN/Cephalon-Vesqa/issues">Sorun bildir</a></p>

## İlk kurulum

**Windows 10 veya 11 (64 bit)**, .NET Framework 4.8, Windows PowerShell 5.1 ve internet bağlantısı gerekir.

1. [CephalonVesqa.exe dosyasını indir](https://github.com/DC-DN/Cephalon-Vesqa/releases/latest/download/CephalonVesqa.exe). Yazma iznin olan bir klasöre taşı ve çalıştır. Başka dosya indirmen gerekmez.
2. Vesqa, **Türkçe OCR** ve **Microsoft Edge WebView2 Runtime** bileşenlerini kontrol eder. İkisi de kuruluysa doğrudan açılır.
3. Eksik bileşen varsa **Eksikleri yükle** düğmesine bas. Vesqa yalnızca eksikleri Microsoft’tan indirip kurar. **Çıkış** ile kurulum yapmadan kapatabilirsin.
4. Warframe’i Steam veya Epic Games üzerinden **Türkçe** ve tercihen **kenarlıksız tam ekran** modunda aç. Vesqa oyunu algıladıktan 10 saniye sonra gizli simgelere küçülür.
5. Oyun ön plandayken ilk kullanım turu başlar. **Tamamlandı** ile bitir veya **Sonra devam et** ile bir sonraki açılışa ertele.
6. Oyun içinde **Ctrl + Q** ile arayüzü açıp kapat. Kısayolu değiştirmek için sağ üstteki kaleme tıkla.

### Kurulum ekranı çıkarsa

Türkçe OCR, ödül adlarını ekrandan okur. Windows Update gerekirse temel Türkçe dil desteğini de kurar. Windows yönetici izni isteyebilir. Görüntü dilini değiştirmen gerekmez. WebView2 ise oyun içi arayüzü ve rehber turunu gösterir.

Kurulumdan sonra Vesqa bileşenleri tekrar kontrol eder. Windows yeniden başlatma isterse çalışmalarını kaydet, bilgisayarı yeniden başlat ve Vesqa’yı aç. Kurulum başarısız olursa internet bağlantını ve Windows Update’i kontrol et.

<details>
<summary>Eksik bileşenler ekranını göster</summary>

![Vesqa bileşen kontrolü ve Eksikleri yükle düğmesi](docs/kurulum.png)

</details>

## Oyun sırasında

| Özellik | Nasıl kullanılır? |
| --- | --- |
| Relik ödülleri | Görev başında veya devamında bir relik seç. Vesqa olası ödüllerin Ducat ve Platinum değerlerini gösterir. Görev sonundaki ödül kartları da otomatik okunur. |
| Market Araması | Türkçe Prime parça adı veya İngilizce eşya adı yaz. Satıcıları ya da alıcıları filtrele. **Mesajı kopyala** düğmesiyle hazırlanan teklifi oyun sohbetine yapıştır, kontrol et ve gönder. |
| Market Hesabım | warframe.market hesabına giriş yaparak ilanlarını yönet. |
| Buildler | Ekipmanı seç. Mod kartlarının üzerine gelerek etkilerini incele. Varsa bağlı Exalted silaha aynı ekrandan geç. Görseller uygulamaya gömülüdür. |
| Nasıl Yapılır? | “Kavat nasıl edinirim?” gibi sorular sor. Türkçe yanıtları ve kaynaklarını incele. |

![Vesqa Buildler sekmesinde Banshee Prime için örnek sonuçlar](docs/buildler.png)

<details>
<summary>İlk kullanım turunu göster</summary>

![Market mesajı kopyalama adımı](docs/tur.png)

</details>

## Güncellemeler

Vesqa açılışta bu deponun en son yayınını denetler. Daha yeni bir sürüm varsa güncelleme imzasını ve dosyanın SHA-256 özetini doğrular, güncellemeyi uygular ve yeniden başlar. 4.12.0 ve sonrasında Vesqa açıkken 5 dakikada bir yeni sürüm arar. Yeni sürüm varsa sağ altta 25 saniyelik bir bildirim görürsün. **Güncelle** ile işlemi başlatabilirsin. Ertelersen 30 dakika sonra yeniden hatırlatır.

**Daha önce elden EXE aldıysan** gizli simgelerde Vesqa’ya sağ tıkla, **Güncellemeleri denetle** seçeneğine bas. Depo adresi sorulursa `https://github.com/DC-DN/Cephalon-Vesqa` yaz. Bu seçenek yoksa eski Vesqa’yı kapat ve yukarıdaki indirme bağlantısından yeni EXE’yi al.

**İçerik üreticilerinin dizilimleri** uygulama sürümünden bağımsız güncellenir. GitHub Actions altı saatte bir kanal listelerini, oyun sürümlerini ve Mastery Foundry yayınlarını kontrol etmek üzere ayarlandı. Video karelerini yalnızca geliştiricinin bilgisayarı okur. Bu bilgisayar kapalıyken yeni videolar sırada bekler. GitHub Actions doğrulanan sonuçları yayımlar.

Vesqa açılışta ve saatte bir YouTube dizilim kataloğunu GitHub üzerinden kontrol eder. Çevrimdışıyken son kayıtlı veya uygulamayla gelen dizilimleri kullanır. 4.13.0 ile birlikte ekipman seçtiğinde Mastery Foundry kayıtları ve bağlantılı silah dizilimleri de GitHub kataloğundan gelir. Bu kayıtlar bir saat önbellekte tutulur. Overframe, GitHub sunucularına erişim vermediğinde seçtiğin ekipmanın sonuçları doğrudan Overframe üzerinden sorgulanır. Ayrıntılar için seçtiğin Overframe dizilimi canlı açılır.

Oyuncuların bilgisayarında arka planda video taraması veya indirmesi yapılmaz. Kaynak bağlantısını kopyalayıp videoyu istersen kendin açabilirsin.

## Sorun giderme

- **Relik fiyatları görünmüyor.** Oyun ön plandayken **F8** ile tekrar tara. Ödül isimlerinin üzerine gelen bilgi kutusunu kaldır. Türkçe OCR bileşenini ve oyun dilini kontrol et.
- **Arayüz açılmıyor.** WebView2 Runtime kurulumunu kontrol et. Kısayol başka bir uygulamayla çakışıyorsa gizli simgelerden **Kısayolu değiştir** seçeneğini kullan.
- **Windows yayıncıyı doğrulayamıyor.** BETA sürümünde Windows yayıncı sertifikası bulunmuyor. İndirme kaynağını kontrol et. Dosyanın SHA-256 özetini sürüm notlarıyla karşılaştırabilirsin.
- **Yanlış eşleşme gördün.** [Sorun bildirirken](https://github.com/DC-DN/Cephalon-Vesqa/issues/new) sürümü, ekran çözünürlüğünü, arayüz ölçeğini ve tema adını belirt. Görsel paylaşırsan kişisel bilgilerini gizle.

## Veri kullanımı ve kaynaklar

Vesqa relik adlarını ve ödülleri Windows OCR ile ekrandan okur. Oyun dosyalarını değiştirmez. Ayarları, WebView2 profilini ve önbelleği Windows kullanıcı hesabında saklar. İlanlar için warframe.market, seçtiğin ekipmanın dizilimleri için Overframe ve Mastery Foundry, rehberler için [Warframe Wiki](https://wiki.warframe.com/) ve çeviri hizmetleriyle bağlantı kurar. Serbest arama ve çeviride sorgu metni dış hizmetlere gönderilebilir.

Fiyatlar ilanlara dayanır ve değişebilir. OCR ve otomatik Türkçe açıklamalar hata içerebilir. Takas öncesinde eşya adını ve fiyatı doğrula.

Warframe Wiki içeriklerinin Türkçe uyarlamaları [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/) kapsamındadır. Vesqa bağımsız bir topluluk projesidir. Digital Extremes veya warframe.market ile resmî bağlantısı yoktur.

## Kullanım koşulları

Cephalon Vesqa ücretsiz ve kapalı kaynaklıdır. Uygulamanın ana kaynak kodu bu depoda yayımlanmaz. Depo, dağıtım dosyalarına, belgelere, katalog verilerine ve katalog otomasyonuna ev sahipliği yapar.

Uygulamayı paylaşmak için [resmî indirme sayfasına](https://github.com/DC-DN/Cephalon-Vesqa/releases/latest) bağlantı ver. [Kullanım koşullarını](LICENSE.txt) ve [üçüncü taraf bildirimlerini](THIRD-PARTY-NOTICES.txt) uygulamada gizli simgeler menüsündeki **Hakkında** seçeneğinden de okuyabilirsin.

Warframe’e ait oyun görselleri, karakterler, isimler ve ilgili fikrî mülkiyet hakları Digital Extremes Ltd. ve diğer ilgili hak sahiplerine aittir.

**© 2026 Carnage · Tüm hakları saklıdır.**

