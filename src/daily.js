/** Deterministic picks: the same date always gives the same word. */

/** FNV-1a 32-bit hash of a string. */
export function hash(text) {
  let h = 0x811c9dc5
  for (const char of text) {
    h ^= char.codePointAt(0)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h
}

/** `2026-12-02` in the visitor's local time. */
export function dayKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** Index of today's entry for a vocabulary. */
export function dailyIndex(vocabulary, date = new Date()) {
  return hash(`${dayKey(date)}:${vocabulary.id}`) % vocabulary.entries.length
}

/** Another index, different from the current one when possible. */
export function nextIndex(vocabulary, current, random = Math.random) {
  const size = vocabulary.entries.length
  if (size < 2) return current
  const offset = 1 + Math.floor(random() * (size - 1))
  return (current + offset) % size
}

/** Today's word of every vocabulary. */
export function wordsOfTheDay(vocabularies, date = new Date()) {
  return vocabularies.map((vocabulary) => ({ vocabulary, entry: vocabulary.entries[dailyIndex(vocabulary, date)] }))
}
