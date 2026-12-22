# Benim Müziğim (Android'e kurulabilir)

YouTube'un resmi oynatıcısıyla çalan, zevkini analiz edip öneri veren kişisel müzik çalar.

## Telefona kurulum (iki yol)

### A) Ücretsiz HTTPS barındırma (en kolayı)
Bu klasördeki dosyaları GitHub Pages, Netlify veya Cloudflare Pages'e yükle.
Telefonda Chrome ile adresi aç, menüden "Uygulamayı yükle" / "Ana ekrana ekle" de.

### B) Telefonun kendisinde (Termux)
    pkg install nodejs
    node server.js
Chrome'da http://localhost:5173 aç, "Ana ekrana ekle" de.

> Not: Uygulama olarak kurulabilmesi için adres https:// veya localhost olmalı.

## API anahtarı (arama ve öneriler için)
Ayarlar sekmesindeki adımları izle. Ücretsiz kota ~100 arama/gün; öneriler 8 saat önbelleğe alınır.
Anahtarsız: YouTube bağlantısı yapıştırıp çalabilir, kendi kaydettiklerini dinleyebilirsin.

## Özellikler
- Zevk analizi: türleri (arabesk, pop, rap, rock, halk, sanat, slow, elektronik) şarkı adı, sanatçı, etiket ve YouTube konu bilgisinden tespit eder; dinleme süresi, beğeni ve listelere göre profil çıkarır
- Ana sayfada "Zevk haritan", "Sana özel", tür karışımları, "Bu türe odaklan"
- Kuyruk bitince benzer şarkılarla otomatik devam (kapatılabilir), "Sırada" panelinde önerileri sabitle/çıkar
- Radyo, uyku zamanlayıcısı, karıştır/tekrar, 30 gün gizle, tür düzeltme
- Beğendiklerim, çalma listeleri (sıralama), geçmiş, son 4 hafta istatistikleri
- Ruh halini yaz ("yağmurlu gece slow arabesk"), bul, liste yap
- Arka plan türe ve kapak rengine göre değişir
- Kilit ekranı / bildirim kontrolleri (Media Session)

## Sınırlar
Şarkılar YouTube'un resmi oynatıcısıyla çalar: reklamlar ve gömme kısıtlamaları geçerlidir.
Ekran kapalıyken çalmaya devam etmesi Android/Chrome sürümüne göre değişir; YouTube'un resmi oynatıcısı arka plan çalmayı garanti etmez.

## Güncelleme notları
- Kaldığın yerden devam, şarkı sözleri (LRCLIB), oynatma hızı, yazıyla çalma listesi ("Seçki"), YouTube çalma listesi içe aktarma, klasörler, akıllı listeler, renk/AMOLED teması.
- APK: bildirimde ve kilit ekranında önceki / oynat-duraklat / sonraki düğmeleri. Derleme hata verirse sade sürüm otomatik derlenir.
- YouTube'un kendi oynatıcısı kullanıldığı için ekolayzır, geçiş efekti (crossfade) ve ses normalleştirme yapılamaz.
