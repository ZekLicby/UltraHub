import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { WRITING_TOPICS } from '../src/modules/japanese/data/writingVocabulary.ts'

const [kanjiDirectory, iconsPath] = process.argv.slice(2)
if (!kanjiDirectory || !iconsPath) throw new Error('Indique a pasta kanji/ e o arquivo icons.json.')

const destination = new URL('../src/modules/japanese/data/writing/', import.meta.url)
const { icons, width, height, prefix } = JSON.parse(readFileSync(iconsPath, 'utf8'))
if (prefix !== 'fluent-emoji-flat') throw new Error('Use as ilustrações Fluent Emoji Flat.')

const vocabulary = WRITING_TOPICS.flatMap(({ words }) => words)
const characters = new Set(vocabulary.flatMap(({ reading, spelling }) => [...reading, ...spelling]))
const paths = {}
for (const char of [...characters].sort()) {
  const filename = char.codePointAt(0).toString(16).padStart(5, '0') + '.svg'
  const svg = readFileSync(join(kanjiDirectory, filename), 'utf8')
  const strokes = Array.from(svg.matchAll(/<path\b[^>]*\sd="([^"]+)"/g), match => match[1])
  if (!strokes.length || !svg.includes('viewBox="0 0 109 109"') || /<g [^>]*transform=/.test(svg)) {
    throw new Error(`Verifique o diagrama de ${char} em ${filename}.`)
  }
  paths[char] = strokes
}

const symbols = vocabulary.map(({ cue }) => {
  const icon = icons[cue]
  if (!icon || !/^[\w-]+$/.test(cue) || /<script|<foreignObject|\bon\w+=|href="[^#]/i.test(icon.body)) {
    throw new Error(`Verifique a ilustração ${cue}.`)
  }
  return `<symbol id="${cue}" viewBox="0 0 ${icon.width ?? width} ${icon.height ?? height}">${icon.body}</symbol>`
})

const credits = readFileSync(new URL('credits.txt', destination), 'utf8')
const sprite = [
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">',
  `<metadata>${credits.slice(credits.indexOf('Fluent Emoji Flat'))}</metadata>`,
  ...symbols, '</svg>', '',
]
const strokeLines = Object.entries(paths).map(([char, strokes]) => `    "${char}": ${JSON.stringify(strokes)}`)
const diagrams = [
  '{',
  '  "source": "KanjiVG © 2009–2026 Ulrich Apel, https://kanjivg.tagaini.net/",',
  '  "license": "Path subset, CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/",',
  '  "strokes": {', strokeLines.join(',\n'), '  }', '}', '',
]
writeFileSync(new URL('kanjivg.json', destination), diagrams.join('\n'))
writeFileSync(new URL('illustrations.svg', destination), sprite.join('\n'))
