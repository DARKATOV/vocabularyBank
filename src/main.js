import { dailyIndex, nextIndex } from './daily.js'
import { createProgress } from './progress.js'
import { VOCABULARIES } from './vocabularies.js'

const CODE = new Set(['unix', 'git', 'javascript', 'html'])
const progress = createProgress()
const grid = document.querySelector('#cards')
const summary = document.querySelector('#summary')
const total = VOCABULARIES.reduce((sum, v) => sum + v.entries.length, 0)

const todayText = new Intl.DateTimeFormat('es-ES', { dateStyle: 'full' }).format(new Date())
document.querySelector('#today').textContent = todayText.charAt(0).toUpperCase() + todayText.slice(1)

function renderSummary() {
  const learned = VOCABULARIES.reduce((sum, v) => sum + progress.count(v.id), 0)
  summary.textContent = `${learned} de ${total} palabras aprendidas`
}

function card(vocabulary) {
  let index = dailyIndex(vocabulary)
  const article = document.createElement('article')
  article.className = 'card'
  article.dataset.vocabulary = vocabulary.id
  const meaningId = `meaning-${vocabulary.id}`
  article.innerHTML = `
    <p class="eyebrow"></p>
    <p class="today">Palabra del día</p>
    <h2 class="term"></h2>
    <button type="button" class="reveal" aria-expanded="false" aria-controls="${meaningId}">Ver significado</button>
    <div class="meaning" id="${meaningId}" hidden><p class="text"></p><code class="example"></code></div>
    <div class="row">
      <button type="button" class="chip next">Otra palabra</button>
      <button type="button" class="chip learned" aria-pressed="false">La sé</button>
    </div>
    <div class="progress"><span class="bar"><span></span></span><small></small></div>`
  const $ = (selector) => article.querySelector(selector)
  $('.eyebrow').textContent = vocabulary.name
  const reveal = $('.reveal')
  const meaning = $('.meaning')

  function render() {
    const entry = vocabulary.entries[index]
    $('.today').hidden = index !== dailyIndex(vocabulary)
    $('.term').textContent = entry.term
    $('.term').classList.toggle('is-code', CODE.has(vocabulary.id))
    $('.text').textContent = entry.meaning
    $('.example').textContent = entry.example ?? ''
    $('.example').hidden = !entry.example
    const known = progress.has(vocabulary.id, entry.term)
    $('.learned').setAttribute('aria-pressed', String(known))
    $('.learned').textContent = known ? '✓ Aprendida' : 'La sé'
    const count = progress.count(vocabulary.id)
    $('.bar span').style.width = `${(count / vocabulary.entries.length) * 100}%`
    $('.progress small').textContent = `${count}/${vocabulary.entries.length}`
    renderSummary()
  }

  function setRevealed(open) {
    meaning.hidden = !open
    reveal.setAttribute('aria-expanded', String(open))
    reveal.textContent = open ? 'Ocultar significado' : 'Ver significado'
  }

  reveal.addEventListener('click', () => setRevealed(meaning.hidden))
  $('.next').addEventListener('click', () => {
    index = nextIndex(vocabulary, index)
    setRevealed(false)
    render()
  })
  $('.learned').addEventListener('click', () => {
    progress.toggle(vocabulary.id, vocabulary.entries[index].term)
    render()
  })

  render()
  return article
}

grid.replaceChildren(...VOCABULARIES.map(card))

document.querySelector('#reset').addEventListener('click', () => {
  if (!confirm('¿Borrar el progreso de todas las palabras?')) return
  progress.reset()
  grid.replaceChildren(...VOCABULARIES.map(card))
})
