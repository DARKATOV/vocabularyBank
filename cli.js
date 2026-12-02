#!/usr/bin/env node
// Prints today's words in the terminal, like the first version did: node cli.js
import { wordsOfTheDay } from './src/daily.js'
import { VOCABULARIES } from './src/vocabularies.js'

const today = new Intl.DateTimeFormat('es-ES', { dateStyle: 'full' }).format(new Date())
console.log(`\nPalabras del día · ${today}\n`)
for (const { vocabulary, entry } of wordsOfTheDay(VOCABULARIES)) {
  console.log(`  ${vocabulary.name.padEnd(14)} ${entry.term}`)
  console.log(`  ${''.padEnd(14)} → ${entry.meaning}\n`)
}
