// Tekrarsız soru destesi (Harfleri Yakala). Kiosk açık kaldıkça her oyun, daha önce sorulmamış
// sorulardan seçer; hepsi sorulunca deste baştan başlar. Bir oyunda aynı soru iki kez gelmez,
// yeni destenin ilk oyununda da bir önceki oyunun soruları en sona kalır (art arda gelmesin).
// rows: o anki etkin sorular, zaten rastgele sırada (ORDER BY RANDOM()).
function createQuestionDeck() {
    let seen = new Set()
    let last = new Set()

    return {
        pick(rows, count) {
            const picked = rows.filter(r => !seen.has(r.id)).slice(0, count)
            if (picked.length < count) {
                // Deste bitti: yeni tur. Önce son oyunda sorulmayanlar, sonra kalanlar.
                seen = new Set()
                const ids = new Set(picked.map(r => r.id))
                const rest = rows.filter(r => !ids.has(r.id))
                const fill = [...rest.filter(r => !last.has(r.id)), ...rest.filter(r => last.has(r.id))]
                picked.push(...fill.slice(0, count - picked.length))
            }
            for (const r of picked) seen.add(r.id)
            last = new Set(picked.map(r => r.id))
            return picked
        },
    }
}

module.exports = { createQuestionDeck }
