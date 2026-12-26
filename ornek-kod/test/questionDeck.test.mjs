import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { createQuestionDeck } = require('../src/questionDeck.js')

const rows = (...ids) => ids.map(id => ({ id }))
const ids = (list) => list.map(r => r.id)

test('deste: bitene kadar sorulan soru tekrar gelmez, yeni destede son oyunun soruları sona kalır', () => {
    const deck = createQuestionDeck()
    const all = rows(1, 2, 3, 4, 5)
    assert.deepEqual(ids(deck.pick(all, 2)), [1, 2])
    assert.deepEqual(ids(deck.pick(all, 2)), [3, 4])
    assert.deepEqual(ids(deck.pick(all, 3)), [5, 1, 2])
    assert.deepEqual(ids(deck.pick(all, 3)), [3, 4, 1])
})

test('deste: soru sayısı eldekinden fazlaysa hepsi bir kez gelir; silinen/yeni sorular izlenir', () => {
    const deck = createQuestionDeck()
    assert.deepEqual(ids(deck.pick(rows(1, 2, 3), 10)), [1, 2, 3])
    assert.deepEqual(ids(deck.pick(rows(2, 3, 4), 2)), [4, 2])
    assert.deepEqual(deck.pick([], 5), [])
})
