/** Learned terms per vocabulary, kept in localStorage when available. */
const KEY = 'vocabulario:v1'

export function createProgress(storage = safeStorage()) {
  let learned = read(storage)
  const persist = () => {
    try {
      storage?.setItem(KEY, JSON.stringify(Object.fromEntries([...learned].map(([id, set]) => [id, [...set]]))))
    } catch {
      // storage blocked or full: keep the progress in memory
    }
  }
  return {
    has: (vocabularyId, term) => learned.get(vocabularyId)?.has(term) ?? false,
    count: (vocabularyId) => learned.get(vocabularyId)?.size ?? 0,
    toggle(vocabularyId, term) {
      const set = learned.get(vocabularyId) ?? new Set()
      if (set.has(term)) set.delete(term)
      else set.add(term)
      learned.set(vocabularyId, set)
      persist()
      return set.has(term)
    },
    reset() {
      learned = new Map()
      persist()
    },
  }
}

function read(storage) {
  try {
    const data = JSON.parse(storage?.getItem(KEY) ?? '{}')
    return new Map(
      Object.entries(data)
        .filter(([, terms]) => Array.isArray(terms))
        .map(([id, terms]) => [id, new Set(terms.filter((t) => typeof t === 'string'))]),
    )
  } catch {
    return new Map()
  }
}

function safeStorage() {
  try {
    return globalThis.localStorage ?? null
  } catch {
    return null
  }
}
