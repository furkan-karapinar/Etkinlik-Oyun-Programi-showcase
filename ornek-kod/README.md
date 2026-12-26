# Örnek kod: tekrarsız soru destesi

Asıl projeden alınan küçük bir parça. Firmaya ait bilgi içermiyor.

| Dosya | Ne yapar |
|---|---|
| [`questionDeck.js`](src/questionDeck.js) | Bütün sorular sorulmadan hiçbirini tekrar getirmez. Deste yenilenince bir önceki oyunun sorularını en sona bırakır. |

Testler desteyi sonuna kadar tüketmeyi, soru sayısının yetmediği durumu, araya eklenen ve silinen soruları kapsıyor.

## Çalıştırma

Gerekli: [Node.js](https://nodejs.org) 20 ya da üzeri. Ek paket kurulmuyor.

```bash
cd ornek-kod
node --test
```
