import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { dailyIndex, dayKey, hash, nextIndex, wordsOfTheDay } from '../../src/daily.js'
import { VOCABULARIES } from '../../src/vocabularies.js'

const vocab = { id: 'test', name: 'Test', entries: ['a', 'b', 'c', 'd', 'e'].map((term) => ({ term, meaning: term })) }

describe('daily picks', () => {
  it('formats the local day', () => {
    assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05')
  })

  it('is stable for the whole day and changes between days', () => {
    const morning = dailyIndex(vocab, new Date(2026, 11, 2, 8))
    const night = dailyIndex(vocab, new Date(2026, 11, 2, 23))
    assert.equal(morning, night)
    const week = new Set(Array.from({ length: 30 }, (_, d) => dailyIndex(vocab, new Date(2026, 11, d + 1))))
    assert.ok(week.size > 1)
  })

  it('differs between vocabularies on the same day', () => {
    assert.notEqual(hash('2026-12-02:english'), hash('2026-12-02:git'))
  })

  it('stays within bounds', () => {
    for (let d = 1; d <= 366; d++) {
      const i = dailyIndex(vocab, new Date(2026, 0, d))
      assert.ok(i >= 0 && i < vocab.entries.length)
    }
  })

  it('never repeats the current word when asking for another', () => {
    for (const r of [0, 0.25, 0.5, 0.999]) {
      const next = nextIndex(vocab, 2, () => r)
      assert.notEqual(next, 2)
      assert.ok(next >= 0 && next < 5)
    }
    assert.equal(nextIndex({ id: 'x', entries: [{ term: 'solo' }] }, 0), 0)
  })

  it('returns one word per vocabulary', () => {
    const words = wordsOfTheDay(VOCABULARIES, new Date(2026, 11, 2))
    assert.equal(words.length, VOCABULARIES.length)
    for (const { vocabulary, entry } of words) assert.ok(vocabulary.entries.includes(entry))
  })
})

describe('vocabularies', () => {
  it('have unique ids, terms and a meaning for every entry', () => {
    assert.equal(new Set(VOCABULARIES.map((v) => v.id)).size, VOCABULARIES.length)
    for (const vocabulary of VOCABULARIES) {
      assert.ok(vocabulary.entries.length >= 10, vocabulary.id)
      const terms = vocabulary.entries.map((e) => e.term)
      assert.equal(new Set(terms).size, terms.length, `duplicated term in ${vocabulary.id}`)
      for (const entry of vocabulary.entries) assert.ok(entry.meaning?.trim(), `${vocabulary.id}: ${entry.term}`)
    }
  })

  it('fixes the v1 typos', () => {
    const english = VOCABULARIES.find((v) => v.id === 'english').entries.map((e) => e.term)
    assert.ok(english.includes('length'))
    assert.ok(!english.includes('lenght'))
    const js = VOCABULARIES.find((v) => v.id === 'javascript').entries.map((e) => e.term).join(' ')
    assert.doesNotMatch(js, /substr\(/)
  })
})
