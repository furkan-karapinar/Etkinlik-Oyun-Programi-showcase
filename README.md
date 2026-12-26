# Etkinlik Oyun Programı

**Bir organizasyon firmasının düğün, mezuniyet ve benzeri etkinliklerde büyük ekrana verdiği, 11 oyunlu masaüstü programı.**

![Electron](https://img.shields.io/badge/Electron-44-47848F?logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Test](https://img.shields.io/badge/otomatik_test-200%2B-2ea44f)

https://github.com/user-attachments/assets/a9262444-b3c1-4c38-95f5-935982216ac5

Tanıtım filmi: 1 dk 28 sn, sesli · [filmi indir](assets/tanitim.mp4?raw=true) · [altyazı](assets/tanitim-altyazi.srt)

**Durum:** Etkinliklerde kullanılıyor, satışa hazırlanıyor. Kaynak kodu kapalı, bu sayfa projeyi anlatıyor.

## Sorun

Firma, etkinlikte gelip geçenin ilgisini çekecek oyunlu bir ekran istiyordu. Elindeki WinForms programı istenen görüntüyü vermiyordu.

## Çözüm

Programı Electron ve React ile sıfırdan yazdım. Oyunlar perdeli ve ışıklı bir sahnede, müzik ve geçişlerle oynanıyor. Bilgi yarışması, karaoke ve çarkıfelek dahil 11 oyun var.

İçerik ayrı bir yönetim programından hazırlanıyor. Firma her müşterisi için ayrı içerik giriyor, etkinlik günü iki tıkla açıyor. Aynı etkinlikte farklı gruplar varsa, örneğin çocuklar ya da Türkçe bilmeyen konuklar, oyuna girerken grup seçiliyor ve ona uygun sorular geliyor.

## Firmaya ne kattı

- Tek program farklı etkinlik türlerinde kullanılıyor.
- Firma içeriği kendisi hazırlıyor, her etkinlik için yazılımcıya ihtiyacı yok.
- Program, makinesiyle birlikte satılabilecek bir ürün olmaya hazırlanıyor.

## Nasıl çalışıyor

```mermaid
flowchart LR
    Y["Yönetim programı<br/>müşteriye özel içerik"] --> DB[("SQLite")]
    DB --> O["Oyun programı<br/>büyük ekran"]
    L["Makineye özel lisans"] --> O
```

## Öne çıkan teknik kararlar

- **Yönetim ekranı ayrı program oldu.** Önce oyunun içindeydi, içerik hazırlamak kolaylaşsın diye ayırdım.
- **Lisans makineye bağlı.** Anahtar internet olmadan doğrulanıyor, başka bilgisayara taşınınca geçersiz oluyor.
- **Satış için ayrı bir Linux kurulumu hazırladım.** Açılınca doğrudan oyuna giriyor, kullanıcı izinleri kısıtlı, disk şifreli.
- **Aynı soru üst üste gelmiyor.** Bütün sorular sorulmadan hiçbiri tekrar etmiyor.

Son maddenin kodu ve testi [`ornek-kod/`](ornek-kod) klasöründe.

## Teknolojiler

| Alan | Kullanılanlar |
|---|---|
| Uygulama | Electron 44, Node.js, SQLite (better-sqlite3) |
| Arayüz | React 19, Vite 8, Tailwind CSS 4, Motion, Howler |
| Dağıtım | Windows ve Debian tabanlı Linux kurulumu |
| Test | Node.js test çalıştırıcısı: 200'den fazla test |

Yaklaşık 16.300 satır kod.

## Ekranlar

| | |
|---|---|
| ![Kim Biliyor oyununda süreli, dört seçenekli soru](assets/kim-biliyor.jpg) Kim Biliyor | ![Karaoke oyununda şarkı seçme ekranı](assets/karaoke.jpg) Karaoke |
| ![Bilgi Arenası oyununda yarışmacı kayıt ekranı](assets/bilgi-arenasi.jpg) Bilgi Arenası | ![Çarkıfelek oyununda puan ve görev dilimleri olan çark](assets/carkifelek.jpg) Çarkıfelek |

Görsellerdeki soru, şarkı ve yarışmacı bilgileri örnek.

## Rolüm

Oyun ve yönetim programlarını, lisans sistemini ve Linux kurulumunu geliştirdim. Firmanın web sitesini de programın görünümüne uygun hazırladım.

Kod bir firmaya ait olduğu için açık değil. Teknik görüşmede programı ve kararlarımı ekran paylaşarak anlatabilirim.

[LinkedIn](https://linkedin.com/in/furkan-karapinar) · [furkankarapinar.2003@gmail.com](mailto:furkankarapinar.2003@gmail.com) · [Diğer projelerim](https://github.com/furkan-karapinar)

<details>
<summary>English summary</summary>

A desktop program with 11 stage-style games that an event company shows on a big screen at weddings, graduations and similar events. I rebuilt it from scratch with Electron and React because the previous WinForms program could not deliver the look the company wanted. A separate admin program lets the company prepare content for each customer and switch it on in two clicks. Licences are bound to the machine and verified offline. 200+ automated tests. The source code is private.
</details>

<sub>Filmin seslendirmesi yapay sesle (XTTS-v2) üretildi. [Ses modelinin lisansı](https://huggingface.co/coqui/XTTS-v2/blob/main/LICENSE.txt)</sub>
