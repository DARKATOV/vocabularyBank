import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'

import { createProgress } from '../../src/progress.js'

const memory = (initial = {}) => {
  const data = new Map(Object.entries(initial))
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) }
}

describe('progress', () => {
  it('toggles and persists learned words', () => {
    const storage = memory()
    const progress = createProgress(storage)
    assert.equal(progress.toggle('git', 'git init'), true)
    assert.equal(progress.count('git'), 1)
    const reloaded = createProgress(storage)
    assert.equal(reloaded.has('git', 'git init'), true)
    assert.equal(reloaded.toggle('git', 'git init'), false)
    assert.equal(reloaded.count('git'), 0)
  })

  it('resets everything', () => {
    const progress = createProgress(memory())
    progress.toggle('html', '<p>')
    progress.reset()
    assert.equal(progress.count('html'), 0)
  })

  it('ignores corrupt data and blocked storage', () => {
    assert.equal(createProgress(memory({ 'vocabulario:v1': '{"git":"nope","html":[1,"<p>"]}' })).count('html'), 1)
    assert.equal(createProgress(memory({ 'vocabulario:v1': 'not json' })).count('git'), 0)
    const blocked = { getItem: () => { throw new Error('blocked') }, setItem: () => { throw new Error('blocked') } }
    const progress = createProgress(blocked)
    assert.equal(progress.toggle('git', 'x'), true)
  })
})

describe('cli', () => {
  it('prints one word per vocabulary', () => {
    const cli = fileURLToPath(new URL('../../cli.js', import.meta.url))
    const output = execFileSync(process.execPath, [cli], { encoding: 'utf8' })
    assert.match(output, /Palabras del día/)
    for (const name of ['Inglés', 'Terminal Unix', 'Git', 'JavaScript', 'HTML', 'Informática']) assert.match(output, new RegExp(name))
  })
})
